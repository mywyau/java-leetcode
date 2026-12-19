import { copyFile, mkdir, readFile, readdir, rename, stat } from "node:fs/promises";
import path from "node:path";

const validId = /^[a-z0-9-]+$/;
const validAttempt = /^[1-9][0-9]*$/;

async function isFile(filename) {
  return (await stat(filename).catch((error) => {
    if (error.code === "ENOENT" || error.code === "ENOTDIR") return null;
    throw error;
  }))?.isFile() ?? false;
}

async function attemptFolders(root) {
  const folders = await readdir(root, { withFileTypes: true }).catch((error) => {
    if (error.code === "ENOENT") return [];
    throw error;
  });
  return folders
    .filter((folder) => folder.isDirectory() && validAttempt.test(folder.name))
    .map((folder) => Number(folder.name))
    .filter(Number.isSafeInteger)
    .sort((left, right) => right - left);
}

async function createAttempt(root, starter, sourceFile) {
  await mkdir(root, { recursive: true });
  while (true) {
    const [highest = 0] = await attemptFolders(root);
    if (highest === Number.MAX_SAFE_INTEGER) throw new Error("The attempt number limit has been reached.");
    const attempt = path.join(root, String(highest + 1));
    try {
      await mkdir(attempt);
    } catch (error) {
      if (error.code === "EEXIST" && (await stat(attempt)).isDirectory()) continue;
      throw error;
    }
    const temporary = path.join(attempt, ".starter.tmp");
    await copyFile(starter, temporary);
    await rename(temporary, path.join(attempt, sourceFile));
    return attempt;
  }
}

export async function runVariant({ root, sourceFile, check, commandLine = process.argv.slice(2) }) {
  const [command, id, number, ...extra] = commandLine;
  if (!["start", "retry", "check"].includes(command) || !id || !validId.test(id)
      || extra.length || (number !== undefined && (command !== "check" || !validAttempt.test(number) || !Number.isSafeInteger(Number(number))))) {
    throw new Error("Usage: practice start|retry|check <exercise> [attempt number for check]");
  }

  const problem = path.join(root, "problems", id);
  const starter = path.join(problem, sourceFile);
  const catalog = await readFile(path.join(root, "variants.tsv"), "utf8");
  const row = catalog.split(/\r?\n/).map((line) => line.split("\t")).find((fields) =>
    (fields.length === 2 && fields[0] === id) || (fields.length === 4 && fields[2] === id),
  );
  const sharedId = row?.length === 2 ? row[1] : null;
  if (!row || (sharedId !== null && !validId.test(sharedId)) || !(await isFile(starter))) throw new Error("Exercise not found.");

  const attempts = path.join(root, "attempts", id);
  const candidates = number === undefined ? await attemptFolders(attempts) : [number];
  let attempt;
  for (const candidate of candidates) {
    const folder = path.join(attempts, String(candidate));
    if (await isFile(path.join(folder, sourceFile))) {
      attempt = folder;
      break;
    }
  }

  const sharedRoot = path.resolve(process.env.JAVA_PRACTICE_ROOT ?? path.join(root, "..", "java"));
  const sharedProblem = sharedId === null ? null : path.join(sharedRoot, "problems", sharedId);
  if (command === "check") {
    if (!attempt) throw new Error("Attempt not found. Start the exercise to create one.");
    return check({ source: path.join(attempt, sourceFile), problem, sharedRoot, sharedProblem });
  }

  if (command === "retry" || !attempt) attempt = await createAttempt(attempts, starter, sourceFile);
  const localPrompt = path.join(problem, "prompt.txt");
  const promptFile = sharedProblem && !(await isFile(localPrompt)) ? path.join(sharedProblem, "prompt.txt") : localPrompt;
  const prompt = await readFile(promptFile, "utf8");
  console.log(prompt.trimEnd());
  console.log(`\nEdit ${path.join(attempt, sourceFile)}\nRun node ${path.join(root, "practice.mjs")} check ${id}`);
  return 0;
}
