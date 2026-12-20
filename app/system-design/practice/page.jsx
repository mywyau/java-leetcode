import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { isLocalHost } from "../../../lib/practice.js";
import { practicePromptGroups } from "../practice-prompts.js";

export const metadata = { title: "System Design Practice Prompts" };

export default async function PracticePrompts() {
  if (!isLocalHost((await headers()).get("host"))) notFound();

  return (
    <main className="practice-home">
      <header className="topics-header">
        <h1>Practice prompts</h1>
        <Link className="library-topics-link" href="/system-design">
          <span aria-hidden="true">← </span>System Design
        </Link>
      </header>

      {practicePromptGroups.map(({ id, title, prompts }) => (
        <section className="topic-card-group" key={id} aria-labelledby={id}>
          <h2 id={id}>{title}</h2>
          <ul className="home-topic-grid practice-prompt-cards">
            {prompts.map(({ slug, title, situation }) => (
              <li key={slug}>
                <Link className="home-topic" href={`/system-design/practice/${slug}`}>
                  <h3>{title}</h3>
                  <p>{situation}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
