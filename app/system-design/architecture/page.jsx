import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { isLocalHost } from "../../../lib/practice.js";
import { architectureGroups } from "../architecture-topics.js";

export const metadata = { title: "Architecture Topics" };

export default async function ArchitectureTopics() {
  if (!isLocalHost((await headers()).get("host"))) notFound();

  return (
    <main className="practice-home architecture-topics">
      <header className="topics-header">
        <h1>Architecture topics</h1>
        <Link className="library-topics-link" href="/system-design">
          <span aria-hidden="true">← </span>System Design
        </Link>
      </header>

      {architectureGroups.map(({ id, title, description, topics }) => (
        <section className="topic-card-group" key={id} aria-labelledby={id}>
          <h2 id={id}>{title}</h2>
          <p>{description}</p>
          <ul className="home-topic-grid">
            {topics.map(({ title, description, slug }) => (
              <li key={slug}>
                <Link className="home-topic" href={`/system-design/${slug}`}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <span className="home-topic-footer">Read article <span aria-hidden="true">→</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
