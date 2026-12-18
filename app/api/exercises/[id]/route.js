import { getExercise, isLocalHost, PracticeError, updateExercise } from "../../../../lib/practice.js";

export const runtime = "nodejs";

function problemResponse(error) {
  if (error instanceof PracticeError) return Response.json({ error: error.message }, { status: error.status });
  console.error(error);
  return Response.json({ error: "The local practice runner could not complete the request." }, { status: 500 });
}

export async function GET(request, { params }) {
  try {
    if (!isLocalHost(request.headers.get("host"))) {
      throw new PracticeError("Exercises are available from this local app.", 403);
    }
    const { id } = await params;
    const attempt = new URL(request.url).searchParams.get("attempt");
    if (attempt !== null && !/^[1-9][0-9]*$/.test(attempt)) {
      throw new PracticeError("Invalid attempt number.");
    }
    return Response.json(await getExercise(id, attempt === null ? null : Number(attempt)));
  } catch (error) {
    return problemResponse(error);
  }
}

export async function POST(request, { params }) {
  try {
    const host = request.headers.get("host");
    const origin = request.headers.get("origin");
    if (!isLocalHost(host) || (origin && origin !== "http://" + host)) {
      throw new PracticeError("The practice runner accepts requests from this local app.", 403);
    }
    if (!request.headers.get("content-type")?.startsWith("application/json")) {
      throw new PracticeError("Expected a JSON request.", 415);
    }
    const limit = 800_000;
    if (Number(request.headers.get("content-length")) > limit) {
      throw new PracticeError("The request is too large.", 413);
    }
    let body;
    try {
      body = await request.json();
    } catch {
      throw new PracticeError("Invalid JSON request.");
    }
    const { id } = await params;
    return Response.json(await updateExercise(id, body));
  } catch (error) {
    return problemResponse(error);
  }
}
