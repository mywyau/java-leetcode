import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { isLocalHost } from "../../../../lib/practice.js";
import { architectureGroups } from "../../architecture-topics.js";
import { findPracticePrompt } from "../../practice-prompts.js";
import { practiceSolutions } from "../../practice-solutions.js";
import WorkedSolution from "../WorkedSolution.jsx";

const relatedTopics = new Map(architectureGroups.flatMap(({ topics }) => topics.map(({ slug, title }) => [slug, title])));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: findPracticePrompt(slug)?.title ?? "System Design" };
}

export default async function PracticePrompt({ params }) {
  if (!isLocalHost((await headers()).get("host"))) notFound();
  const { slug } = await params;
  const prompt = findPracticePrompt(slug);
  if (!prompt) notFound();
  const solution = practiceSolutions[slug];

  return (
    <main className="practice-home architecture-article">
      <Link className="library-topics-link" href="/system-design/practice">
        <span aria-hidden="true">← </span>Practice prompts
      </Link>

      <article aria-labelledby="prompt-title">
        <header>
          <h1 id="prompt-title">{prompt.title}</h1>
          <p>{prompt.situation}</p>
        </header>

        <section aria-labelledby="requirements-title">
          <h2 id="requirements-title">Requirements</h2>
          <ul className="architecture-steps">
            {prompt.requirements.map((requirement) => <li key={requirement}>{requirement}</li>)}
          </ul>
        </section>

        <section aria-labelledby="questions-title">
          <h2 id="questions-title">Questions to explore</h2>
          <ol className="architecture-steps">
            {prompt.questions.map((question) => <li key={question}>{question}</li>)}
          </ol>
        </section>

        <section aria-labelledby="sketch-title">
          <h2 id="sketch-title">What to sketch</h2>
          <p>{prompt.sketch}</p>
          <p><Link href="/playground">Open design playground</Link></p>
        </section>

        {solution ? <WorkedSolution solution={solution} /> : null}

        <section aria-labelledby="related-title">
          <h2 id="related-title">Related architecture articles</h2>
          <ul className="architecture-steps">
            {prompt.related.map((topic) => (
              <li key={topic}><Link href={`/system-design/${topic}`}>{relatedTopics.get(topic)}</Link></li>
            ))}
          </ul>
        </section>
      </article>
    </main>
  );
}
