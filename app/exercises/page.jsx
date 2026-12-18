import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { getCatalog, getExercise, isLocalHost } from "../../lib/practice.js";
import { selectLanguage } from "../../lib/languages.js";
import { normalizeTopic } from "../../lib/topics.js";
import PracticeWorkspace from "../components/PracticeWorkspace.jsx";

export const dynamic = "force-dynamic";

export const metadata = { title: "Exercises" };

export default async function Exercises({ searchParams }) {
  if (!isLocalHost((await headers()).get("host"))) notFound();
  const [catalog, query] = await Promise.all([getCatalog(), searchParams]);
  const preferred = catalog.find((exercise) => exercise.id === query.exercise || Object.values(exercise.variants).includes(query.exercise));
  const topic = normalizeTopic(query.topic);
  const featured = catalog.find((exercise) => exercise.topic === topic);
  const initial = preferred ?? featured
    ?? catalog.find((exercise) => exercise.id === "java-check-seat")
    ?? catalog[0];
  if (!initial) return <main className="empty-workspace">No exercises found.</main>;

  const linkedLanguage = preferred && Object.entries(preferred.variants).find(([, id]) => id === query.exercise)?.[0];
  const language = selectLanguage(initial, query.language ?? linkedLanguage);
  const initialTopic = initial.topic === topic ? topic : "";
  return (
    <PracticeWorkspace
      catalog={catalog}
      initial={initial}
      initialExercise={await getExercise(initial.variants[language])}
      initialTopic={initialTopic}
    />
  );
}
