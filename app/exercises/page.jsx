import { headers } from "next/headers";
import { canUseLocalRunner, getCatalog, getExercise, hostedPracticeEnabled } from "../../lib/practice.js";
import { selectLanguage } from "../../lib/languages.js";
import { normalizeTopic } from "../../lib/topics.js";
import PracticeWorkspace from "../components/PracticeWorkspace.jsx";

export const dynamic = "force-dynamic";

export const metadata = { title: "Practice" };

export default async function Exercises({ searchParams }) {
  const localRunner = canUseLocalRunner((await headers()).get("host"));
  const [catalog, query] = await Promise.all([getCatalog(), searchParams]);
  const topic = normalizeTopic(query.topic);
  const featured = catalog.find((exercise) => exercise.topic === topic);
  const preferred = catalog.find((exercise) =>
    (!featured || exercise.topic === topic)
    && (exercise.id === query.exercise || Object.values(exercise.variants).includes(query.exercise)),
  );
  const initial = preferred ?? featured
    ?? catalog.find((exercise) => exercise.id === "java-check-seat")
    ?? catalog[0];
  if (!initial) return <main className="empty-workspace">No exercises found.</main>;

  const linkedLanguage = preferred && Object.entries(preferred.variants).find(([, id]) => id === query.exercise)?.[0];
  const language = selectLanguage(initial, query.language ?? linkedLanguage);
  return (
    <PracticeWorkspace
      key={initial.topic}
      groups={[{ exercises: catalog.filter((exercise) => exercise.topic === initial.topic) }]}
      initial={initial}
      initialExercise={await getExercise(initial.variants[language], null, { includeAttempts: localRunner })}
      localRunner={localRunner}
      hostedPractice={!localRunner && hostedPracticeEnabled()}
    />
  );
}
