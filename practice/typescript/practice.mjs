import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { copyFile, mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { runVariant } from "../support/variant-runner.mjs";

const root = fileURLToPath(new URL(".", import.meta.url));
const require = createRequire(import.meta.url);

function runNode(args, cwd) {
  const result = spawnSync(process.execPath, args, { cwd, stdio: "inherit" });
  if (result.error) throw result.error;
  return result.status ?? 1;
}

async function check({ source, problem }) {
  const scratch = await mkdtemp(path.join(os.tmpdir(), "onesmallrefactor-typescript-"));
  try {
    await Promise.all([
      copyFile(source, path.join(scratch, "solution.ts")),
      copyFile(path.join(root, "support", "models.ts"), path.join(scratch, "models.ts")),
      copyFile(path.join(root, "support", "check-helpers.cjs"), path.join(scratch, "check-helpers.cjs")),
      copyFile(path.join(problem, "checks.cjs"), path.join(scratch, "checks.cjs")),
    ]);

    const compiled = runNode([require.resolve("typescript/lib/tsc.js"), "--target", "es2022", "--module", "commonjs", "--strict", "--noEmitOnError", "--pretty", "false", "solution.ts", "models.ts"], scratch);
    if (compiled !== 0) return compiled;
    return runNode(["--test", "checks.cjs"], scratch);
  } finally {
    await rm(scratch, { recursive: true, force: true });
  }
}

try {
  process.exitCode = await runVariant({ root, sourceFile: "solution.ts", check });
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
