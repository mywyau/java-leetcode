import { spawn } from "node:child_process";
import { createHash, randomUUID } from "node:crypto";
import { lstat, readdir, readFile, rename, rm, stat, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { normalizeTopic } from "./topics.js";

const tracks = {
  java: {
    root: path.resolve(process.env.JAVA_PRACTICE_ROOT ?? "practice/java"),
    sourceFile: "Solution.java",
    checkFile: "Checks.java",
    interpreter: "bash",
  },
  python: {
    root: path.resolve(process.env.PYTHON_PRACTICE_ROOT ?? "practice/python"),
    sourceFile: "solution.py",
    checkFile: "checks.py",
    interpreter: "python3",
    catalogFile: "variants.tsv",
    sharedContent: "java",
  },
  scala: {
    root: path.resolve(process.env.SCALA_PRACTICE_ROOT ?? "practice/scala"),
    sourceFile: "Solution.scala",
    checkFile: "Checks.scala",
    interpreter: process.execPath,
    runner: "practice.mjs",
    catalogFile: "variants.tsv",
    sharedContent: "java",
    checkTimeout: 90_000,
  },
  typescript: {
    root: path.resolve(process.env.TYPESCRIPT_PRACTICE_ROOT ?? "practice/typescript"),
    sourceFile: "solution.ts",
    checkFile: "checks.cjs",
    interpreter: process.execPath,
    runner: "practice.mjs",
    catalogFile: "variants.tsv",
    sharedContent: "java",
  },
  go: {
    root: path.resolve(process.env.GO_PRACTICE_ROOT ?? "practice/go"),
    sourceFile: "solution.go",
    checkFile: "solution_test.go",
    interpreter: process.execPath,
    runner: "practice.mjs",
    catalogFile: "variants.tsv",
    sharedContent: "java",
    checkTimeout: 60_000,
  },
};
const activeExercises = new Set();
const idPattern = /^[a-z0-9-]+$/;

function languageForId(id) {
  const prefix = id.split("-", 1)[0];
  return Object.hasOwn(tracks, prefix) ? prefix : "java";
}

export class PracticeError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}

export function canUseLocalRunner(host) {
  return process.env.VERCEL !== "1" && /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host ?? "");
}

export function hostedPracticeEnabled() {
  return process.env.ENABLE_HOSTED_PRACTICE === "true";
}

async function optionalFile(filename) {
  try {
    return await readFile(filename, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }
}

export async function getCatalog() {
  const catalogs = await Promise.all(Object.keys(tracks).map(getTrackCatalog));
  const entries = catalogs.flat();
  const problems = new Map();
  for (const { problemId, topic, title, difficulty } of entries) {
    if (title !== undefined && !problems.has(problemId)) {
      problems.set(problemId, { id: problemId, topic, title, difficulty, variants: {} });
    }
  }
  for (const { id, problemId, language } of entries) {
    const problem = problems.get(problemId);
    if (problem) problem.variants[language] = id;
  }
  return [...problems.values()];
}

async function catalogRows(track) {
  const catalog = await readFile(path.join(track.root, track.catalogFile ?? "curriculum.tsv"), "utf8");
  return catalog.trim().split(/\r?\n/).map((line) => line.split("\t"));
}

async function getSharedId(track, id) {
  const row = (await catalogRows(track)).find((entry) => entry.length === 2 && entry[0] === id);
  return row && idPattern.test(row[1]) ? row[1] : null;
}

async function getTrackCatalog(language) {
  const track = tracks[language];
  const problemsRoot = path.join(track.root, "problems");
  const [curriculum, folders] = await Promise.all([
    catalogRows(track),
    readdir(problemsRoot, { withFileTypes: true }),
  ]);

  const available = new Set(
    folders.filter((folder) => folder.isDirectory() && idPattern.test(folder.name) && languageForId(folder.name) === language)
      .map((folder) => folder.name),
  );
  const exercises = [];

  for (const row of curriculum) {
    if (row.length === 2) {
      const [id, problemId] = row;
      if (available.delete(id)) exercises.push({ id, problemId, language });
    } else {
      const [topic, difficulty, id, title] = row;
      if (available.delete(id)) exercises.push({ id, problemId: id, topic: normalizeTopic(topic), title, difficulty, language });
    }
  }

  const additional = await Promise.all(Array.from(available).sort().map(async (id) => {
    const prompt = await optionalFile(path.join(problemsRoot, id, "prompt.txt"));
    if (prompt === null) return null;
    return { id, problemId: id, title: prompt.split(/\r?\n/, 1)[0], topic: "Additional problems", difficulty: "", language };
  }));

  return exercises.concat(additional.filter(Boolean));
}

async function attemptNumbers(track, id) {
  let entries;
  try {
    entries = await readdir(path.join(track.root, "attempts", id), { withFileTypes: true });
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
  const numbers = entries
    .filter((entry) => entry.isDirectory() && /^[1-9][0-9]*$/.test(entry.name))
    .map((entry) => Number(entry.name))
    .filter(Number.isSafeInteger);
  const complete = await Promise.all(numbers.map(async (number) => {
    try {
      return (await stat(solutionPath(track, id, number))).isFile() ? number : null;
    } catch (error) {
      if (error.code === "ENOENT" || error.code === "ENOTDIR") return null;
      throw error;
    }
  }));
  return complete.filter((number) => number !== null).sort((left, right) => right - left);
}

function solutionPath(track, id, attempt) {
  return path.join(track.root, "attempts", id, String(attempt), track.sourceFile);
}

export async function getExerciseModel(id) {
  if (!idPattern.test(id) || languageForId(id) !== "java") throw new PracticeError("Exercise not found.", 404);
  const { root, sourceFile } = tracks.java;
  const folder = path.join(root, "problems", id);
  const model = (await optionalFile(path.join(folder, "model.txt")))?.trim();
  if (!model) {
    if (await optionalFile(path.join(folder, sourceFile)) === null) {
      throw new PracticeError("Exercise not found.", 404);
    }
    return null;
  }
  if (!/^[a-z-]+\/[A-Za-z]+\.java$/.test(model)) {
    throw new PracticeError("Exercise Java model is invalid.", 500);
  }
  return path.join(root, "support", model);
}

export async function getExercise(id, requestedAttempt = null, { includeAttempts = true } = {}) {
  if (!idPattern.test(id)) throw new PracticeError("Exercise not found.", 404);
  const language = languageForId(id);
  const track = tracks[language];
  const { sourceFile } = track;
  const folder = path.join(track.root, "problems", id);
  const [content, starter, attempts] = await Promise.all([
    exerciseText(track, id),
    optionalFile(path.join(folder, sourceFile)),
    includeAttempts ? attemptNumbers(track, id) : [],
  ]);
  const [prompt, hint] = content;
  if (prompt === null || starter === null) throw new PracticeError("Exercise not found.", 404);
  if (requestedAttempt !== null && !attempts.includes(requestedAttempt)) {
    throw new PracticeError("That attempt could not be found.", 404);
  }

  const latest = attempts[0] ?? null;
  const attempt = requestedAttempt ?? latest;
  const code = attempt === null ? starter : await optionalFile(solutionPath(track, id, attempt));
  if (code === null) throw new PracticeError(`The attempt is missing its ${sourceFile} file.`, 409);

  return {
    language,
    sourceFile,
    prompt: prompt.replace(/^[^\n]*\n\s*/, "").trimEnd(),
    hint: hint?.trim() ?? "",
    code,
    attempt,
    attempts,
    latest,
    version: createHash("sha256").update(JSON.stringify([attempt, code])).digest("hex"),
  };
}

export async function getReferenceSolution(id) {
  if (!idPattern.test(id)) throw new PracticeError("Exercise not found.", 404);
  const language = languageForId(id);
  const track = tracks[language];
  const local = await optionalFile(path.join(track.root, "problems", id, "reference", track.sourceFile));
  if (local !== null) return { language, code: local.trimEnd() };

  const sharedId = language === "java" ? id : await getSharedId(track, id);
  if (sharedId) {
    const python = tracks.python;
    const variant = (await catalogRows(python)).find((row) => row.length === 2 && row[1] === sharedId)?.[0];
    if (variant && idPattern.test(variant)) {
      const code = await optionalFile(path.join(python.root, "problems", variant, "reference", python.sourceFile));
      if (code !== null) return { language: "python", code: code.trimEnd() };
    }
  }
  throw new PracticeError("No reference solution is available for this exercise.", 404);
}

export async function getExerciseChecks(id) {
  if (!idPattern.test(id)) throw new PracticeError("Exercise not found.", 404);
  const language = languageForId(id);
  const sharedId = language === "scala" ? await getSharedId(tracks.scala, id) : null;
  const testLanguage = sharedId ? "java" : language;
  const track = tracks[testLanguage];
  const code = await optionalFile(path.join(track.root, "problems", sharedId ?? id, track.checkFile));
  if (code === null) throw new PracticeError("No test cases are available for this exercise.", 404);

  return {
    fileName: track.checkFile,
    language: testLanguage === "typescript" ? "javascript" : testLanguage,
    code,
  };
}

export async function getPythonCheckFiles(id, code) {
  if (!idPattern.test(id) || languageForId(id) !== "python") {
    throw new PracticeError("Hosted checks are available for Python exercises.", 404);
  }

  const { root, sourceFile, checkFile } = tracks.python;
  const [exercise, checks] = await Promise.all([
    getExercise(id, null, { includeAttempts: false }),
    getExerciseChecks(id),
  ]);
  const support = await readdir(path.join(root, "support"), { withFileTypes: true });
  const paths = ["practice", ...support.filter((file) => file.isFile() && file.name.endsWith(".py"))
    .map((file) => "support/" + file.name)];
  const runnerFiles = await Promise.all(paths.map(async (filename) => ({
    path: filename,
    content: await readFile(path.join(root, filename)),
  })));

  return [
    ...runnerFiles,
    { path: `problems/${id}/${sourceFile}`, content: exercise.code },
    { path: `problems/${id}/${checkFile}`, content: checks.code },
    { path: `attempts/${id}/1/${sourceFile}`, content: code },
  ];
}

async function exerciseText(track, id) {
  const names = ["prompt.txt", "hint.txt"];
  const local = await Promise.all(names.map((name) => optionalFile(path.join(track.root, "problems", id, name))));
  if (!track.sharedContent || local.every((text) => text !== null)) return local;

  const sharedId = await getSharedId(track, id);
  if (!sharedId) return local;

  const sharedTrack = tracks[track.sharedContent];
  return Promise.all(names.map((name, index) => local[index] ?? optionalFile(path.join(sharedTrack.root, "problems", sharedId, name))));
}

function runPractice(track, command, id, attempt) {
  return new Promise((resolve, reject) => {
    const args = [path.join(track.root, track.runner ?? "practice"), command, id];
    if (attempt !== undefined) args.push(String(attempt));
    const startedAt = performance.now();
    const child = spawn(track.interpreter, args, {
      cwd: track.root,
      env: { ...process.env, JAVA_PRACTICE_ROOT: tracks.java.root, TERM_PROGRAM: "" },
      detached: true,
      stdio: ["ignore", "pipe", "pipe"],
    });

    let output = "";
    let reason = "";
    let killTimer;

    function signalGroup(signal) {
      if (child.pid === undefined) return;
      try {
        process.kill(-child.pid, signal);
      } catch (error) {
        if (error.code !== "ESRCH") throw error;
      }
    }

    function stop(message) {
      if (reason) return;
      reason = message;
      signalGroup("SIGTERM");
      killTimer = setTimeout(() => signalGroup("SIGKILL"), 500);
    }

    const timeoutMs = command === "check" ? track.checkTimeout ?? 20_000 : 20_000;
    const timeout = setTimeout(() => stop(`The runner timed out after ${timeoutMs / 1000} seconds.`), timeoutMs);
    function append(chunk) {
      const remaining = 100_000 - output.length;
      if (remaining > 0) output += chunk.slice(0, remaining);
      if (chunk.length > remaining) stop("The runner exceeded the output limit.");
    }

    child.stdout.setEncoding("utf8").on("data", append);
    child.stderr.setEncoding("utf8").on("data", append);
    child.on("error", (error) => {
      if (error.code === "ENOENT") {
        reject(new PracticeError(`The local runner needs ${track.interpreter} on your PATH.`, 503));
      } else {
        reject(error);
      }
    });
    child.on("close", (code) => {
      clearTimeout(timeout);
      clearTimeout(killTimer);
      const passed = code === 0 && !reason;
      resolve({
        passed,
        output: [output.trimEnd(), reason].filter(Boolean).join("\n"),
        durationMs: passed && command === "check" ? performance.now() - startedAt : undefined,
      });
    });
  });
}

async function runSetup(track, command, id) {
  const result = await runPractice(track, command, id);
  if (!result.passed) throw new PracticeError(result.output || "Could not open the attempt.", 500);
}

async function saveCode(track, id, attempt, code) {
  const destination = solutionPath(track, id, attempt);
  const temporary = path.join(path.dirname(destination), "." + randomUUID() + ".tmp");
  try {
    await writeFile(temporary, code, { flag: "wx" });
    await rename(temporary, destination);
  } finally {
    await unlink(temporary).catch((error) => {
      if (error.code !== "ENOENT") throw error;
    });
  }
}

export async function updateExercise(id, payload) {
  const { action, version, code, attempts } = payload ?? {};
  const deleteAll = action === "delete-all";
  const deleting = deleteAll || action === "delete-previous";
  const valid = deleting
    ? Array.isArray(attempts)
    : ["save", "run", "reset"].includes(action) && typeof version === "string" && typeof code === "string";
  if (!valid) throw new PracticeError("Invalid attempt request.");
  const track = tracks[languageForId(id)];
  if (!deleting && Buffer.byteLength(code, "utf8") > 128_000) throw new PracticeError(`${track.sourceFile} is too large.`, 413);
  if (activeExercises.has(id)) throw new PracticeError("An action is already running for this exercise.", 409);

  activeExercises.add(id);
  try {
    let current = await getExercise(id);
    if (deleting) return await deleteAttempts(track, id, current, attempts, deleteAll);

    if (version !== current.version) {
      throw new PracticeError("The saved attempt changed. Copy any unsaved edits and reload to see the latest version.", 409);
    }
    if (current.attempt === null) {
      await runSetup(track, "start", id);
      current = await getExercise(id);
      if (action === "reset" && code === current.code) return { exercise: current };
    }
    if (code !== current.code) await saveCode(track, id, current.attempt, code);
    if (action === "reset") await runSetup(track, "retry", id);

    const result = action === "run" ? await runPractice(track, "check", id, current.attempt) : null;
    return { exercise: await getExercise(id, action === "reset" ? null : current.attempt), result };
  } finally {
    activeExercises.delete(id);
  }
}

async function deleteAttempts(track, id, current, expectedAttempts, deleteAll) {
  const attempts = current.attempts;
  if (attempts.length !== expectedAttempts.length || attempts.some((number, index) => number !== expectedAttempts[index])) {
    throw new PracticeError("Attempt history changed. Reload the exercise before deleting attempts.", 409);
  }
  const targets = attempts.slice(deleteAll ? 0 : 1).reverse();
  if (!targets.length) return { exercise: current };

  const attemptsRoot = path.join(track.root, "attempts");
  const folder = path.join(attemptsRoot, id);
  const directories = await Promise.all([lstat(attemptsRoot), lstat(folder)]);
  if (directories.some((entry) => !entry.isDirectory())) {
    throw new PracticeError("The attempt history must be stored in a local exercise directory.", 409);
  }

  let warning;
  for (const attempt of targets) {
    try {
      await rm(path.join(folder, String(attempt)), { recursive: true, force: true });
    } catch (error) {
      console.error(error);
      warning = "Some attempts could not be deleted.";
      break;
    }
  }
  return { exercise: await getExercise(id, deleteAll ? null : current.latest), warning };
}
