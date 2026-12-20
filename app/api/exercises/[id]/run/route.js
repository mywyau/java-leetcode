import { runHostedPython } from "../../../../../lib/hosted-python.js";
import { getPythonCheckFiles, hostedPracticeEnabled, PracticeError } from "../../../../../lib/practice.js";

export const runtime = "nodejs";
export const maxDuration = 30;

const bodyLimit = 800_000;
let activeRuns = 0;

async function readCode(request) {
  const type = request.headers.get("content-type")?.split(";", 1)[0].trim().toLowerCase();
  if (type !== "application/json") throw new PracticeError("Expected a JSON request.", 415);
  if (Number(request.headers.get("content-length")) > bodyLimit) {
    throw new PracticeError("The request is too large.", 413);
  }

  const reader = request.body?.getReader();
  if (!reader) throw new PracticeError("Invalid JSON request.");
  const chunks = [];
  let bytes = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > bodyLimit) {
        await reader.cancel();
        throw new PracticeError("The request is too large.", 413);
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  let payload;
  try {
    payload = JSON.parse(Buffer.concat(chunks, bytes).toString("utf8"));
  } catch {
    throw new PracticeError("Invalid JSON request.");
  }
  if (typeof payload?.code !== "string") throw new PracticeError("Expected Python source code.");
  if (Buffer.byteLength(payload.code, "utf8") > 128_000) {
    throw new PracticeError("Python source code is too large.", 413);
  }
  return payload.code;
}

export async function POST(request, { params }) {
  if (!hostedPracticeEnabled()) {
    return Response.json({ error: "Hosted checks are disabled." }, { status: 404 });
  }

  try {
    const origin = request.headers.get("origin");
    if (origin && (!URL.canParse(origin) || new URL(origin).host !== request.headers.get("host"))) {
      throw new PracticeError("Checks accept requests from this practice site.", 403);
    }
    const { id } = await params;
    const code = await readCode(request);
    const files = await getPythonCheckFiles(id, code);
    if (activeRuns >= 4) {
      return Response.json({ error: "All check runners are busy. Try again in a moment." }, {
        status: 429,
        headers: { "Retry-After": "5" },
      });
    }

    activeRuns += 1;
    try {
      return Response.json({ result: await runHostedPython(id, files, request.signal) });
    } finally {
      activeRuns -= 1;
    }
  } catch (error) {
    if (error instanceof PracticeError) {
      return Response.json({ error: error.message }, { status: error.status });
    }
    if (!request.signal.aborted) console.error("Hosted Python checks failed", error.name);
    return Response.json({ error: "The hosted check runner is temporarily unavailable." }, { status: 503 });
  }
}
