import Link from "next/link";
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

const architectureGroups = [
  {
    id: "code-architecture",
    title: "Code architecture",
    description: "Organise code and define responsibilities inside an application.",
    topics: [
      { title: "Layered architecture", description: "Separate presentation, business logic, and data access.", slug: "layered-architecture" },
      { title: "Modular monoliths", description: "Organise one deployable application around clear module boundaries.", slug: "modular-monolith" },
      { title: "Hexagonal architecture", description: "Use ports and adapters to connect business logic to external systems.", slug: "hexagonal-architecture" },
      { title: "CQRS", description: "Separate read and write models where their requirements differ.", slug: "cqrs" },
      { title: "Event sourcing", description: "Rebuild application state from a sequence of recorded events.", slug: "event-sourcing" },
    ],
  },
  {
    id: "system-architecture",
    title: "System architecture",
    description: "Plan how parts of a system deploy, communicate, and handle failures.",
    topics: [
      { title: "Microservices", description: "Design service boundaries and weigh the cost of independent deployment.", slug: "microservices" },
      { title: "API boundaries", description: "Define contracts and plan how clients and services evolve together.", slug: "api-boundaries" },
      { title: "Event-driven architecture", description: "Connect components through events and reason about delivery and ordering.", slug: "event-driven-architecture" },
      { title: "Data ownership and consistency", description: "Decide where data lives and when updates become visible.", slug: "data-ownership-and-consistency" },
      { title: "CAP theorem", description: "Explore the trade-off between consistency and availability when replicas lose contact.", slug: "cap-theorem" },
      { title: "Resilience and fault tolerance", description: "Design for timeouts, partial failures, and recovery.", slug: "resilience-and-fault-tolerance" },
      { title: "Observability", description: "Use logs, metrics, and traces to understand system behaviour.", slug: "observability" },
      { title: "Architecture decision records", description: "Document a decision, the alternatives, and its consequences.", slug: "architecture-decision-records" },
    ],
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
      <section className="home-topics" aria-labelledby="system-design-practice">
        <h2 id="system-design-practice">Practice prompts</h2>
        <div className="system-design-prompts">
          {prompts.map(({ title, situation, questions }) => (
            <details className="panel design-prompt" key={title}>
              <summary>{title}</summary>
              <p>{situation}</p>
              <ul>{questions.map((question) => <li key={question}>{question}</li>)}</ul>
            </details>
          ))}
        </div>
      </section>
      <section className="home-topics architecture-topics" aria-labelledby="architecture-topics">
        <h2 id="architecture-topics">Architecture topics</h2>
        {architectureGroups.map(({ id, title, description, topics }) => (
          <section className="topic-card-group" key={id} aria-labelledby={id}>
            <h3 id={id}>{title}</h3>
            <p>{description}</p>
            <ul className="home-topic-grid">
              {topics.map(({ title, description, slug }) => (
                <li key={slug}>
                  <Link className="home-topic" href={`/system-design/${slug}`}>
                    <h4>{title}</h4>
                    <p>{description}</p>
                    <span className="home-topic-footer">Read article <span aria-hidden="true">→</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </section>
    </main>
  );
}
