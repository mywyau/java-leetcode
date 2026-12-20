import { getEditorAssist } from "../../../../../lib/editor-assist.js";
import { canUseLocalRunner, getExerciseModel, PracticeError } from "../../../../../lib/practice.js";

export const runtime = "nodejs";

export async function POST(request, { params }) {
  const host = request.headers.get("host");
  const origin = request.headers.get("origin");
  if (!canUseLocalRunner(host) || (origin && origin !== "http://" + host)) {
    return Response.json({ error: "Editor assistance is available from this local app." }, { status: 403 });
  }
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return Response.json({ error: "Expected a JSON request." }, { status: 415 });
  }
  if (Number(request.headers.get("content-length")) > 800_000) {
    return Response.json({ error: "The request is too large." }, { status: 413 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON request." }, { status: 400 });
  }

  const { code, completion } = body ?? {};
  if (typeof code !== "string" || Buffer.byteLength(code, "utf8") > 128_000) {
    return Response.json({ error: "Invalid or oversized Java source." }, { status: 400 });
  }
  if (completion != null) {
    const { from, to } = completion;
    if (!Number.isInteger(from) || !Number.isInteger(to) || from < 1 || to < from || to > code.length
      || code[from - 1] !== "." || !/^[\p{ID_Continue}$]*$/u.test(code.slice(from, to))) {
      return Response.json({ error: "Invalid completion position." }, { status: 400 });
    }
  }

  try {
    const { id } = await params;
    const model = await getExerciseModel(id);
    return Response.json(await getEditorAssist({ code, completion, model, signal: request.signal }));
  } catch (error) {
    if (error instanceof PracticeError) return Response.json({ error: error.message }, { status: error.status });
    if (!request.signal.aborted) console.error(error);
    return Response.json({ error: "The local Java compiler could not analyse this source." }, { status: 503 });
  }
}
