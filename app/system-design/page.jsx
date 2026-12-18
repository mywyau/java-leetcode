import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { isLocalHost } from "../../lib/practice.js";

export const metadata = { title: "System Design" };

const prompts = [
  {
    title: "Design a photo-sharing feed",
    situation: "Users can upload photos, follow other accounts, and see recent posts from accounts they follow.",
    questions: ["Where will you store the photos and their metadata?", "When will you assemble each user’s feed?", "How will the design handle accounts with many followers?"],
  },
  {
    title: "Design a background job queue",
    situation: "An app needs to generate reports in the background and let users check when their reports are ready.",
    questions: ["How does a request become a job?", "How will workers retry a job after a failure?", "How will you avoid producing the same report twice?"],
  },
  {
    title: "Design a rate limiter",
    situation: "An API should allow each client up to 100 requests per minute across several servers.",
    questions: ["How will you identify a client and track its requests?", "What happens when several servers receive requests at the same time?", "How should the API respond if the limiter’s data store is unavailable?"],
  },
];

export default async function SystemDesign() {
  if (!isLocalHost((await headers()).get("host"))) notFound();

  return (
    <main className="practice-home">
      <section className="home-intro" aria-labelledby="system-design-title">
        <h1 id="system-design-title">System Design</h1>
        <p>Clarify the requirements, sketch the components, and explain your trade-offs.</p>
      </section>
      <div className="system-design-prompts">
        {prompts.map(({ title, situation, questions }) => (
          <details className="panel design-prompt" key={title}>
            <summary>{title}</summary>
            <p>{situation}</p>
            <ul>{questions.map((question) => <li key={question}>{question}</li>)}</ul>
          </details>
        ))}
      </div>
    </main>
  );
}
