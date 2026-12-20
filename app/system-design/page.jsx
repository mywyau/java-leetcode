import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { isLocalHost } from "../../lib/practice.js";

export const metadata = { title: "System Design" };

export default async function SystemDesign() {
  if (!isLocalHost((await headers()).get("host"))) notFound();

  return (
    <main className="practice-home">
      <section className="home-intro" aria-labelledby="system-design-title">
        <h1 id="system-design-title">System Design</h1>
        <p>Clarify the requirements, sketch the components, and explain your trade-offs.</p>
      </section>

      <nav className="home-topic-grid system-design-catalogs" aria-label="System Design sections">
        <Link className="home-topic" id="system-design-practice" href="/system-design/practice">
          <h2>Practice prompts</h2>
          <p>Work through a scenario, choose what to sketch, and explain your design decisions.</p>
        </Link>
        <Link className="home-topic" id="architecture-topics" href="/system-design/architecture">
          <h2>Architecture topics</h2>
          <p>Explore code and system architecture through articles, diagrams, and self-checks.</p>
        </Link>
      </nav>
    </main>
  );
}
