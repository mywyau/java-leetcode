import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { getCatalog, getExercise, isLocalHost } from "../../lib/practice.js";
import PracticeWorkspace from "../components/PracticeWorkspace.jsx";

export const dynamic = "force-dynamic";

export const metadata = { title: "Exercises | Java Practice" };

export default async function Exercises({ searchParams }) {
  if (!isLocalHost((await headers()).get("host"))) notFound();
  const [catalog, query] = await Promise.all([getCatalog(), searchParams]);
  const preferred = catalog.find((exercise) => exercise.id === query.exercise);
  const featured = catalog.find((exercise) => exercise.topic === query.topic);
  const initial = preferred ?? featured
    ?? catalog.find((exercise) => exercise.id === "java-check-seat")
    ?? catalog[0];
  if (!initial) return <main className="empty-workspace">No exercises found.</main>;

  const initialTopic = initial.topic === query.topic ? query.topic : "";
  return (
    <PracticeWorkspace
      catalog={catalog}
      initial={initial}
      initialExercise={await getExercise(initial.id)}
      initialTopic={initialTopic}
    />
  );
}
