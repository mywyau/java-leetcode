import { spawn } from "node:child_process";
import { createHash, randomUUID } from "node:crypto";
import { readdir, readFile, rename, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

const practiceRoot = path.resolve(process.env.JAVA_PRACTICE_ROOT ?? path.join(process.cwd(), ".."));
const problemsRoot = path.join(practiceRoot, "problems");
const attemptsRoot = path.join(practiceRoot, "attempts");
const activeExercises = new Set();
const idPattern = /^[a-z0-9-]+$/;

export class PracticeError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}

export function isLocalHost(host) {
  return /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host ?? "");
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
  const [curriculum, folders] = await Promise.all([
    readFile(path.join(practiceRoot, "curriculum.tsv"), "utf8"),
    readdir(problemsRoot, { withFileTypes: true }),
  ]);

  const available = new Set(
    folders.filter((folder) => folder.isDirectory() && idPattern.test(folder.name))
      .map((folder) => folder.name),
  );
  const exercises = [];

  for (const line of curriculum.trim().split(/\r?\n/)) {
    const [topic, difficulty, id, title] = line.split("\t");
    if (available.delete(id)) exercises.push({ id, topic, title, difficulty });
  }

  const additional = await Promise.all(Array.from(available).sort().map(async (id) => {
    const prompt = await optionalFile(path.join(problemsRoot, id, "prompt.txt"));
    if (prompt === null) return null;
    return { id, title: prompt.split(/\r?\n/, 1)[0], topic: "Additional problems", difficulty: "" };
  }));

  return exercises.concat(additional.filter(Boolean));
}

async function attemptNumbers(id) {
  let entries;
  try {
    entries = await readdir(path.join(attemptsRoot, id), { withFileTypes: true });
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
  const directories = new Set(entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name));
  const numbers = [];
  for (let number = 1; directories.has(String(number)); number++) numbers.push(number);
  return numbers.reverse();
}

function solutionPath(id, attempt) {
  return path.join(attemptsRoot, id, String(attempt), "Solution.java");
}

export async function getExerciseModel(id) {
  if (!idPattern.test(id)) throw new PracticeError("Exercise not found.", 404);
  const folder = path.join(problemsRoot, id);
  const model = (await optionalFile(path.join(folder, "model.txt")))?.trim();
  if (!model) {
    if (await optionalFile(path.join(folder, "Solution.java")) === null) {
      throw new PracticeError("Exercise not found.", 404);
    }
    return null;
  }
  if (!/^[a-z-]+\/[A-Za-z]+\.java$/.test(model)) {
    throw new PracticeError("Exercise Java model is invalid.", 500);
  }
  return path.join(practiceRoot, "support", model);
}

export async function getExercise(id, requestedAttempt = null) {
  if (!idPattern.test(id)) throw new PracticeError("Exercise not found.", 404);
  const folder = path.join(problemsRoot, id);
  const [prompt, starter, hint, attempts] = await Promise.all([
    optionalFile(path.join(folder, "prompt.txt")),
    optionalFile(path.join(folder, "Solution.java")),
    optionalFile(path.join(folder, "hint.txt")),
    attemptNumbers(id),
  ]);
  if (prompt === null || starter === null) throw new PracticeError("Exercise not found.", 404);
  if (requestedAttempt !== null && !attempts.includes(requestedAttempt)) {
    throw new PracticeError("That attempt could not be found.", 404);
  }

  const latest = attempts[0] ?? null;
  const attempt = requestedAttempt ?? latest;
  const code = attempt === null ? starter : await optionalFile(solutionPath(id, attempt));
  if (code === null) throw new PracticeError("The attempt is missing its Solution.java file.", 409);

  return {
    prompt: prompt.replace(/^[^\n]*\n\s*/, "").trimEnd(),
    hint: hint?.trim() ?? "",
    code,
    attempt,
    attempts,
    latest,
    version: createHash("sha256").update(JSON.stringify([attempt, code])).digest("hex"),
  };
}

function runPractice(command, id, attempt) {
  return new Promise((resolve, reject) => {
    const args = [path.join(practiceRoot, "practice"), command, id];
    if (attempt !== undefined) args.push(String(attempt));
    const child = spawn("bash", args, {
      cwd: practiceRoot,
      env: { ...process.env, TERM_PROGRAM: "" },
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

    const timeout = setTimeout(() => stop("The runner timed out after 20 seconds."), 20_000);
    function append(chunk) {
      const remaining = 100_000 - output.length;
      if (remaining > 0) output += chunk.slice(0, remaining);
      if (chunk.length > remaining) stop("The runner exceeded the output limit.");
    }

    child.stdout.setEncoding("utf8").on("data", append);
    child.stderr.setEncoding("utf8").on("data", append);
    child.on("error", reject);
    child.on("close", (code) => {
      clearTimeout(timeout);
      clearTimeout(killTimer);
      resolve({ passed: code === 0 && !reason, output: [output.trimEnd(), reason].filter(Boolean).join("\n") });
    });
  });
}

async function runSetup(command, id) {
  const result = await runPractice(command, id);
  if (!result.passed) throw new PracticeError(result.output || "Could not open the attempt.", 500);
}

async function saveCode(id, attempt, code) {
  const destination = solutionPath(id, attempt);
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
  const { action, version, code } = payload ?? {};
  if (!["save", "run", "reset"].includes(action) || typeof version !== "string" || typeof code !== "string") {
    throw new PracticeError("Invalid attempt request.");
  }
  if (Buffer.byteLength(code, "utf8") > 128_000) throw new PracticeError("Solution.java is too large.", 413);
  if (activeExercises.has(id)) throw new PracticeError("An action is already running for this exercise.", 409);

  activeExercises.add(id);
  try {
    let current = await getExercise(id);
    if (version !== current.version) {
      throw new PracticeError("The saved attempt changed. Copy any unsaved edits and reload to see the latest version.", 409);
    }
    if (current.attempt === null) {
      await runSetup("start", id);
      current = await getExercise(id);
      if (action === "reset" && code === current.code) return { exercise: current };
    }
    if (code !== current.code) await saveCode(id, current.attempt, code);
    if (action === "reset") await runSetup("retry", id);

    const result = action === "run" ? await runPractice("check", id, current.attempt) : null;
    return { exercise: await getExercise(id, action === "reset" ? null : current.attempt), result };
  } finally {
    activeExercises.delete(id);
  }
}
