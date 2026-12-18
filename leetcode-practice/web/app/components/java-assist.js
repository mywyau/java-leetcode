import { pickedCompletion } from "@codemirror/autocomplete";
import { javaLanguage } from "@codemirror/lang-java";
import { lintGutter, linter } from "@codemirror/lint";

async function requestAssist(endpoint, body, signal) {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal,
  });
  if (!response.ok) throw new Error("The local Java compiler could not analyse this source.");
  return response.json();
}

function applyMember(view, completion, from, to) {
  const existingParens = view.state.sliceDoc(to).startsWith("(");
  const addParens = completion.type === "method" && !existingParens;
  const insert = completion.label + (addParens ? "()" : "");
  const afterName = from + completion.label.length;
  const anchor = addParens
    ? afterName + (completion.parameters ? 1 : 2)
    : afterName + (completion.type === "method" && existingParens ? 1 : 0);
  view.dispatch({
    changes: { from, to, insert },
    selection: { anchor },
    annotations: pickedCompletion.of(completion),
  });
}

async function completeMember(endpoint, context) {
  const match = context.matchBefore(/\.[\p{ID_Continue}$]*/u);
  if (!match || context.state.readOnly) return null;

  const from = match.from + 1;
  const to = context.pos;
  const controller = new AbortController();
  context.addEventListener("abort", () => controller.abort(), { onDocChange: true });

  try {
    const { suggestions } = await requestAssist(endpoint, {
      code: context.state.sliceDoc(),
      completion: { from, to },
    }, controller.signal);

    if (context.aborted || suggestions.length === 0) return null;
    return {
      from,
      to,
      options: suggestions.map((suggestion) => ({ ...suggestion, apply: applyMember })),
      validFor: /^[\p{ID_Continue}$]*$/u,
    };
  } catch {
    return null;
  }
}

export function javaAssist(exerciseId, setUnavailable) {
  const endpoint = "/api/exercises/" + encodeURIComponent(exerciseId) + "/assist";
  let pendingLint;
  return {
    extensions: [
      javaLanguage.data.of({ autocomplete: (context) => completeMember(endpoint, context) }),
      lintGutter(),
      linter(async (view) => {
        pendingLint?.abort();
        const controller = new AbortController();
        pendingLint = controller;
        const code = view.state.sliceDoc();
        if (!code.trim()) {
          setUnavailable(false);
          return [];
        }

        try {
          const { diagnostics } = await requestAssist(endpoint, { code }, controller.signal);
          if (controller.signal.aborted) return [];
          setUnavailable(false);
          return diagnostics.filter(({ from }) => from >= 0).map((diagnostic) => {
            const from = Math.min(diagnostic.from, code.length - 1);
            const to = Math.min(Math.max(from + 1, diagnostic.to), code.length);
            return { ...diagnostic, from, to };
          });
        } catch {
          if (!controller.signal.aborted) setUnavailable(true);
          return [];
        }
      }, { delay: 650 }),
    ],
    dispose: () => pendingLint?.abort(),
  };
}
