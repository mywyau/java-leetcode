import Link from "next/link";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { appName } from "../lib/app-name.js";
import { getCatalog, isLocalHost } from "../lib/practice.js";

export const dynamic = "force-dynamic";

const featuredTopics = [
  { name: "Values and types", description: "Work with numbers, characters, and booleans." },
  { name: "Collections", description: "Choose when to use lists, dictionaries, maps, and sets." },
  { name: "Recursion", description: "Practise base cases and trace smaller calls." },
  { name: "SOLID", description: "Refactor code that needs to change over time." },
];

export default async function Home({ searchParams }) {
  if (!isLocalHost((await headers()).get("host"))) notFound();
  const query = await searchParams;
  if (typeof query.exercise === "string") {
    const params = new URLSearchParams({ exercise: query.exercise });
    if (typeof query.language === "string") params.set("language", query.language);
    redirect("/exercises?" + params);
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
        <h1 id="home-title" aria-label={appName}>
          {appName.split(/(?=[A-Z])/).map((word) => (
            <span className="home-name-word" key={word}>
              <span className="home-name-initial">{word[0]}</span>{word.slice(1)}
            </span>
          ))}
        </h1>
        <p>Practise Java, Python, Scala, TypeScript, and Go in the browser and run the checks when you’re ready.</p>
        <div className="home-actions">
          <Link className="primary-button home-start" href="/topics">Start practicing <span aria-hidden="true">→</span></Link>
          <span className="home-count">{catalog.length} exercises</span>
        </div>
      </section>

      {availableTopics.length > 0 ? (
        <section className="home-topics" aria-labelledby="home-topics-title">
          <div className="home-section-heading">
            <h2 id="home-topics-title">Pick a topic</h2>
            <Link href="/topics">View all topics <span aria-hidden="true">→</span></Link>
          </div>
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
