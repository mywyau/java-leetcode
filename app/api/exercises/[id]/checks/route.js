import { getExerciseChecks, isLocalHost, PracticeError } from "../../../../../lib/practice.js";

export const runtime = "nodejs";

export async function GET(request, { params }) {
  if (!isLocalHost(request.headers.get("host"))) {
    return Response.json({ error: "Test cases are available from this local app." }, { status: 403 });
  }

  try {
    const { id } = await params;
    return Response.json(await getExerciseChecks(id));
  } catch (error) {
    if (error instanceof PracticeError) return Response.json({ error: error.message }, { status: error.status });
    console.error(error);
    return Response.json({ error: "Could not load the test cases." }, { status: 500 });
  }
}
