import { spawnSync } from "node:child_process";
import { copyFile, mkdir, mkdtemp, readFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { runVariant } from "../support/variant-runner.mjs";

function scalaCli(command, sources, args, options) {
  const result = spawnSync(process.env.SCALA_CLI || "scala-cli", [
    command, ...sources, "--server=false", "--scala", "3.3.6", "--jvm", "system", "--color", "never", ...args,
  ], options);
  if (result.error?.code === "ENOENT") throw new Error("Install Scala CLI and put scala-cli on your PATH, or set SCALA_CLI to its executable path.");
  if (result.error) throw result.error;
  return result;
}

async function check({ source, problem, sharedRoot, sharedProblem }) {
  const scratch = await mkdtemp(path.join(os.tmpdir(), "onesmallrefactor-scala-"));
  try {
    const solutionFile = path.basename(source);
    if (!sharedProblem) {
      await Promise.all([
        copyFile(source, path.join(scratch, solutionFile)),
        copyFile(path.join(problem, "Checks.scala"), path.join(scratch, "Checks.scala")),
      ]);
      const result = scalaCli("run", [solutionFile, "Checks.scala"], ["--main-class", "Checks"], { cwd: scratch, stdio: "inherit" });
      return result.status ?? 1;
    }

    const support = path.join(sharedRoot, "support");
    const files = [source, path.join(sharedProblem, "Checks.java"), path.join(support, "PracticeChecks.java")];
    const model = await readFile(path.join(sharedProblem, "model.txt"), "utf8").catch((error) => {
      if (error.code === "ENOENT") return "";
      throw error;
    });
    let modelFile;
    if (model.trim()) {
      const entry = model.trim();
      if (!/^[a-z-]+\/[A-Za-z]+\.java$/.test(entry)) throw new Error("The exercise model is invalid.");
      modelFile = path.basename(entry);
      files.push(path.join(support, entry));
      if (["list", "tree"].includes(path.dirname(entry))) files.push(path.join(support, path.dirname(entry), "ModelChecks.java"));
    }
    await Promise.all(files.map((file) => copyFile(file, path.join(scratch, path.basename(file)))));

    const sources = modelFile ? [solutionFile, modelFile] : [solutionFile];
    const compile = scalaCli("compile", sources, ["--print-class-path"], { cwd: scratch, stdio: ["ignore", "pipe", "inherit"], encoding: "utf8" });
    if (compile.status !== 0) {
      if (compile.stdout) process.stdout.write(compile.stdout);
      return compile.status ?? 1;
    }

    const classpath = compile.stdout.trim().split(/\r?\n/).at(-1);
    if (!classpath) throw new Error("Scala CLI did not return a classpath.");
    const classes = path.join(scratch, "checks");
    await mkdir(classes);
    const javaFiles = files.filter((file) => file.endsWith(".java")).map((file) => path.basename(file));
    const javac = spawnSync("javac", ["--release", "21", "-cp", classpath, "-d", classes, ...javaFiles], { cwd: scratch, stdio: "inherit" });
    if (javac.error) throw javac.error;
    if (javac.status !== 0) return javac.status ?? 1;

    const result = spawnSync("java", ["-cp", `${classes}${path.delimiter}${classpath}`, "Checks"], { cwd: scratch, stdio: "inherit" });
    if (result.error) throw result.error;
    if (result.status === 0) console.log("All local Scala checks passed.");
    return result.status ?? 1;
  } finally {
    await rm(scratch, { recursive: true, force: true });
  }
}

try {
  process.exitCode = await runVariant({ root: fileURLToPath(new URL(".", import.meta.url)), sourceFile: "Solution.scala", check });
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
