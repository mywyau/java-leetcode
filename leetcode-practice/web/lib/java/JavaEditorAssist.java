import com.sun.source.tree.CompilationUnitTree;
import com.sun.source.tree.ErroneousTree;
import com.sun.source.tree.MemberSelectTree;
import com.sun.source.util.JavacTask;
import com.sun.source.util.TreePath;
import com.sun.source.util.TreePathScanner;
import com.sun.source.util.Trees;
import java.io.IOException;
import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Base64;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.stream.Collectors;
import javax.lang.model.element.Element;
import javax.lang.model.element.ElementKind;
import javax.lang.model.element.ExecutableElement;
import javax.lang.model.element.Modifier;
import javax.lang.model.element.TypeElement;
import javax.lang.model.type.DeclaredType;
import javax.lang.model.type.ExecutableType;
import javax.lang.model.type.TypeKind;
import javax.lang.model.type.TypeMirror;
import javax.tools.Diagnostic;
import javax.tools.DiagnosticCollector;
import javax.tools.JavaFileObject;
import javax.tools.SimpleJavaFileObject;
import javax.tools.StandardLocation;
import javax.tools.ToolProvider;

class JavaEditorAssist {
    private static final String COMPLETION_PROBE = "__javaPracticeCompletionPoint";

    public static void main(String[] args) throws IOException {
        String source = new String(System.in.readAllBytes(), StandardCharsets.UTF_8);
        boolean completion = args[0].equals("completion");
        int modelArgument = completion ? 3 : 1;
        if (completion) {
            source = withCompletionProbe(source, Integer.parseInt(args[1]), Integer.parseInt(args[2]));
        }

        var compiler = ToolProvider.getSystemJavaCompiler();
        var diagnostics = new DiagnosticCollector<JavaFileObject>();
        try (var files = compiler.getStandardFileManager(diagnostics, Locale.ENGLISH, StandardCharsets.UTF_8)) {
            files.setLocationFromPaths(StandardLocation.CLASS_PATH, List.of());
            JavaFileObject solution = new SourceFile(source);
            var sources = new ArrayList<JavaFileObject>();
            sources.add(solution);
            if (args.length > modelArgument) {
                files.getJavaFileObjects(Path.of(args[modelArgument])).forEach(sources::add);
            }

            var options = List.of("--release", "21", "-proc:none", "-Xmaxerrs", "30");
            var task = (JavacTask) compiler.getTask(null, files, diagnostics, options, null, sources);
            var units = task.parse();
            task.analyze();

            if (completion) {
                for (CompilationUnitTree unit : units) {
                    if (unit.getSourceFile().toUri().equals(solution.toUri())) {
                        printCompletions(task, unit);
                    }
                }
            } else {
                printDiagnostics(solution, diagnostics.getDiagnostics());
            }
        }
    }

    private static String withCompletionProbe(String source, int from, int to) {
        String suffix = source.substring(to);
        String probe = COMPLETION_PROBE;
        if (!suffix.stripLeading().startsWith("(")) {
            probe += "()";
            if (suffix.matches("(?s)[ \\t]*(?:\\r?\\n|\\}).*") || suffix.isBlank()) {
                probe += ";";
            }
        }
        return source.substring(0, from) + probe + suffix;
    }

    private static void printDiagnostics(JavaFileObject solution, List<Diagnostic<? extends JavaFileObject>> diagnostics) {
        for (var diagnostic : diagnostics) {
            var source = diagnostic.getSource();
            if (source == null || !source.toUri().equals(solution.toUri())) {
                continue;
            }

            String severity = switch (diagnostic.getKind()) {
                case ERROR -> "error";
                case WARNING, MANDATORY_WARNING -> "warning";
                default -> null;
            };
            if (severity != null) {
                long start = diagnostic.getStartPosition();
                if (start == Diagnostic.NOPOS) {
                    start = diagnostic.getPosition();
                }
                System.out.println(start + "\t" + diagnostic.getEndPosition() + "\t" + severity
                        + "\t" + encode(diagnostic.getMessage(Locale.ENGLISH)));
            }
        }
    }

    private static void printCompletions(JavacTask task, CompilationUnitTree unit) {
        var finder = new CompletionReceiver();
        finder.scan(unit, null);
        if (finder.receiver == null) {
            return;
        }

        var trees = Trees.instance(task);
        var types = task.getTypes();
        TypeMirror type = trees.getTypeMirror(finder.receiver);
        if (type == null || type.getKind() == TypeKind.ERROR) {
            return;
        }
        if (type.getKind() == TypeKind.ARRAY) {
            printCompletion("length", "property", "int", 0);
            printCompletion("clone", "method", type + " clone()", 0);
            type = task.getElements().getTypeElement("java.lang.Object").asType();
        }
        if (type.getKind() == TypeKind.TYPEVAR) {
            type = types.erasure(type);
        }
        if (!(type instanceof DeclaredType declared)) {
            return;
        }

        boolean staticAccess = trees.getElement(finder.receiver) instanceof TypeElement;
        var scope = trees.getScope(finder.receiver);
        var owner = (TypeElement) declared.asElement();
        Set<String> signatures = new LinkedHashSet<>();
        for (Element member : task.getElements().getAllMembers(owner)) {
            var kind = member.getKind();
            if (kind != ElementKind.METHOD && !kind.isField()) {
                continue;
            }
            String name = member.getSimpleName().toString();
            if (member.getModifiers().contains(Modifier.STATIC) != staticAccess
                    || !trees.isAccessible(scope, member, declared)) {
                continue;
            }

            if (member instanceof ExecutableElement method) {
                var signature = (ExecutableType) types.asMemberOf(declared, method);
                String parameters = signature.getParameterTypes().stream()
                        .map(Object::toString)
                        .collect(Collectors.joining(", "));
                String detail = signature.getReturnType() + " (" + parameters + ")";
                if (signatures.add(name + " " + detail)) {
                    printCompletion(name, "method", detail, signature.getParameterTypes().size());
                }
            } else if (signatures.add(name)) {
                printCompletion(name, "property", types.asMemberOf(declared, member).toString(), 0);
            }
        }
    }

    private static void printCompletion(String name, String kind, String detail, int parameters) {
        System.out.println(encode(name) + "\t" + kind + "\t" + encode(detail) + "\t" + parameters);
    }

    private static String encode(String text) {
        return Base64.getEncoder().encodeToString(text.getBytes(StandardCharsets.UTF_8));
    }

    private static class CompletionReceiver extends TreePathScanner<Void, Void> {
        private TreePath receiver;

        @Override
        public Void visitMemberSelect(MemberSelectTree node, Void unused) {
            if (node.getIdentifier().contentEquals(COMPLETION_PROBE)) {
                receiver = new TreePath(getCurrentPath(), node.getExpression());
                return null;
            }
            return super.visitMemberSelect(node, unused);
        }

        @Override
        public Void visitErroneous(ErroneousTree node, Void unused) {
            return scan(node.getErrorTrees(), unused);
        }
    }

    private static class SourceFile extends SimpleJavaFileObject {
        private final String code;

        SourceFile(String code) {
            super(URI.create("string:///Solution.java"), Kind.SOURCE);
            this.code = code;
        }

        @Override
        public CharSequence getCharContent(boolean ignoreEncodingErrors) {
            return code;
        }
    }
}
