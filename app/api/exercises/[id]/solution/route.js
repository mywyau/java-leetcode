import { getReferenceSolution, PracticeError } from "../../../../../lib/practice.js";

export const runtime = "nodejs";

export async function GET(_request, { params }) {
  try {
    const { id } = await params;
    return Response.json(await getReferenceSolution(id));
  } catch (error) {
    if (error instanceof PracticeError) return Response.json({ error: error.message }, { status: error.status });
    console.error(error);
    return Response.json({ error: "Could not load the reference solution." }, { status: 500 });
  }
}
