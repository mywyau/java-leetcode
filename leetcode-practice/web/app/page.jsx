import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { getCatalog, getExercise, isLocalHost } from "../lib/practice.js";
import PracticeWorkspace from "./components/PracticeWorkspace.jsx";

export const dynamic = "force-dynamic";

export default async function Home({ searchParams }) {
  if (!isLocalHost((await headers()).get("host"))) notFound();
  const [catalog, query] = await Promise.all([getCatalog(), searchParams]);
  const initial = catalog.find((exercise) => exercise.id === query.exercise)
    ?? catalog.find((exercise) => exercise.id === "java-check-seat")
    ?? catalog[0];
  if (!initial) return <main className="empty-workspace">No exercises found.</main>;

  return <PracticeWorkspace catalog={catalog} initial={initial} initialExercise={await getExercise(initial.id)} />;
}
