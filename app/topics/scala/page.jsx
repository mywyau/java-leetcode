import { headers } from "next/headers";
import { canUseLocalRunner, getCatalog, getExercise, hostedPracticeEnabled } from "../../../lib/practice.js";
import { scalaTopicGroups, scalaTopics } from "../../../lib/topics.js";
import PracticeWorkspace from "../../components/PracticeWorkspace.jsx";

export const metadata = { title: "Scala practice" };

export default async function ScalaPractice({ searchParams }) {
  const localRunner = canUseLocalRunner((await headers()).get("host"));

  const [catalog, query] = await Promise.all([getCatalog(), searchParams]);
  const exercisesByTopic = new Map();
  for (const exercise of catalog) {
    if (!scalaTopics.has(exercise.topic) || !exercise.variants.scala) continue;
    if (!exercisesByTopic.has(exercise.topic)) exercisesByTopic.set(exercise.topic, []);
    exercisesByTopic.get(exercise.topic).push(exercise);
  }

  const groups = scalaTopicGroups.map(({ label, topics }) => ({
    label,
    exercises: topics.flatMap((topic) => exercisesByTopic.get(topic) ?? []),
  }));
  const exercises = groups.flatMap((group) => group.exercises);
  const initial = exercises.find(({ id, variants }) => id === query.exercise || variants.scala === query.exercise)
    ?? exercisesByTopic.get(query.topic)?.[0]
    ?? exercises[0];
  if (!initial) return <main className="empty-workspace">No Scala exercises are available.</main>;

  return (
    <PracticeWorkspace
      libraryTitle="Scala practice"
      groups={groups}
      initial={initial}
      initialExercise={await getExercise(initial.variants.scala, null, { includeAttempts: localRunner })}
      localRunner={localRunner}
      hostedPractice={!localRunner && hostedPracticeEnabled()}
    />
  );
}
