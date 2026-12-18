import Link from "next/link";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { getCatalog, isLocalHost } from "../lib/practice.js";

export const dynamic = "force-dynamic";

const featuredTopics = [
  { name: "Java Primitives", description: "Work with numbers, characters, and booleans." },
  { name: "Java Data Structures", description: "Choose when to use arrays, lists, maps, and sets." },
  { name: "Java Recursion", description: "Practise base cases and trace smaller calls." },
  { name: "SOLID", description: "Refactor Java code that needs to change over time." },
];

export default async function Home({ searchParams }) {
  if (!isLocalHost((await headers()).get("host"))) notFound();
  const query = await searchParams;
  if (typeof query.exercise === "string") {
    redirect("/exercises?" + new URLSearchParams({ exercise: query.exercise }));
  }

  const catalog = await getCatalog();
  const topicCounts = new Map();
  for (const exercise of catalog) {
    topicCounts.set(exercise.topic, (topicCounts.get(exercise.topic) ?? 0) + 1);
  }
  const availableTopics = featuredTopics.filter(({ name }) => topicCounts.has(name));

  return (
    <main className="practice-home">
      <section className="home-intro" aria-labelledby="home-title">
        <h1 id="home-title">Foxglove Archive</h1>
        <p>Practise programming one exercise at a time. Write Java in the browser and run the checks when you’re ready.</p>
        <div className="home-actions">
          <Link className="primary-button home-start" href="/exercises">Browse exercises <span aria-hidden="true">→</span></Link>
          <span className="home-count">{catalog.length} exercises</span>
        </div>
      </section>

      {availableTopics.length > 0 ? (
        <section className="home-topics" aria-labelledby="home-topics-title">
          <h2 id="home-topics-title">Pick a topic</h2>
          <ul className="home-topic-grid">
            {availableTopics.map(({ name, description }) => (
              <li key={name}>
                <Link className="home-topic" href={{ pathname: "/exercises", query: { topic: name } }}>
                  <h3>{name}</h3>
                  <p>{description}</p>
                  <div className="home-topic-footer">
                    <span>{topicCounts.get(name) + (topicCounts.get(name) === 1 ? " exercise" : " exercises")}</span>
                    <span aria-hidden="true">→</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </main>
  );
}
