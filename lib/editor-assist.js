import { execFile } from "node:child_process";
import path from "node:path";

const helper = path.resolve(process.cwd(), "lib/java/JavaEditorAssist.java");

function runCompiler(args, source, signal) {
  return new Promise((resolve, reject) => {
    const command = ["-Xmx192m", "--source", "21", helper, ...args];
    const child = execFile("java", command, { timeout: 8_000, maxBuffer: 512_000, signal }, (error, output) => {
      if (error) reject(error);
      else resolve(output.trimEnd());
    });
    child.stdin.on("error", (error) => {
      if (error.code !== "EPIPE") reject(error);
    });
    child.stdin.end(source);
  });
}

function decode(value) {
  return Buffer.from(value, "base64").toString("utf8");
}

export async function getEditorAssist({ code, completion, model, signal }) {
  const args = completion ? ["completion", String(completion.from), String(completion.to)] : ["diagnostics"];
  if (model) args.push(model);
  const output = await runCompiler(args, code, signal);
  const records = output ? output.split("\n").map((line) => line.split("\t")) : [];
  if (completion) {
    return { suggestions: records.map(([name, type, detail, parameters]) => ({
      label: decode(name), type, detail: decode(detail), parameters: Number(parameters),
    })) };
  }

  return { diagnostics: records.map(([from, to, severity, message]) => ({
    from: Number(from), to: Number(to), severity, message: decode(message),
  })) };
}
