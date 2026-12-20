import { spawnSync } from "node:child_process";
import { copyFile, mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { runVariant } from "../support/variant-runner.mjs";

const root = fileURLToPath(new URL(".", import.meta.url));

async function check({ source, problem }) {
  const scratch = await mkdtemp(path.join(os.tmpdir(), "onesmallrefactor-go-"));
  try {
    await Promise.all([
      copyFile(source, path.join(scratch, "solution.go")),
      copyFile(path.join(problem, "solution_test.go"), path.join(scratch, "solution_test.go")),
      ...["go.mod", "models.go", "checks_test.go"].map((file) => copyFile(path.join(root, "support", file), path.join(scratch, file))),
    ]);

    const result = spawnSync("go", ["test", "-count=1", "-v", "."], {
      cwd: scratch,
      env: { ...process.env, GOWORK: "off", GOTOOLCHAIN: "local" },
      stdio: "inherit",
    });
    if (result.error?.code === "ENOENT") throw new Error("Install Go and put go on your PATH to run these checks.");
    if (result.error) throw result.error;
    return result.status ?? 1;
  } finally {
    await rm(scratch, { recursive: true, force: true });
  }
}

try {
  process.exitCode = await runVariant({ root, sourceFile: "solution.go", check });
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
