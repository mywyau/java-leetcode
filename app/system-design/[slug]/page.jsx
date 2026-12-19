import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { isLocalHost } from "../../../lib/practice.js";
import { architectureArticles } from "../architecture-articles.js";

function findArticle(slug) {
  return Object.hasOwn(architectureArticles, slug) ? architectureArticles[slug] : null;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: findArticle(slug)?.title ?? "System Design" };
}

export default async function ArchitectureArticle({ params }) {
  if (!isLocalHost((await headers()).get("host"))) notFound();
  const { slug } = await params;
  const article = findArticle(slug);
  if (!article) notFound();

  return (
    <main className="practice-home architecture-article">
      <Link className="library-topics-link" href="/system-design#architecture-topics">
        <span aria-hidden="true">← </span>Architecture topics
      </Link>

      <article aria-labelledby="article-title">
        <header>
          <h1 id="article-title">{article.title}</h1>
          <p>{article.intro} <a href={article.source.href}>{article.source.label}</a></p>
        </header>

        <section aria-labelledby="diagram-title">
          <h2 id="diagram-title">{article.diagramTitle}</h2>
          <figure className="architecture-diagram layer-diagram" aria-labelledby="diagram-caption">
            <ol role="list">
              {article.diagram.map(({ name, detail }, index) => (
                <li key={name}>
                  <div className="architecture-diagram-item">
                    <strong>{name}</strong>
                    <span>{detail}</span>
                  </div>
                  {index < article.diagram.length - 1 ? <span className="layer-arrow" aria-hidden="true">↓</span> : null}
                </li>
              ))}
            </ol>
            <figcaption id="diagram-caption">{article.caption}</figcaption>
          </figure>
        </section>

        <section aria-labelledby="example-title">
          <h2 id="example-title">{article.exampleTitle}</h2>
          <ol className="architecture-steps">
            {article.steps.map((step) => <li key={step}>{step}</li>)}
          </ol>
          <p>{article.takeaway}</p>
        </section>

        <section aria-labelledby="article-self-check">
          <h2 id="article-self-check">Check your understanding</h2>
          <p>{article.question}</p>
          <details className="panel design-prompt architecture-self-check">
            <summary>Show answer</summary>
            <p>{article.answer}</p>
          </details>
        </section>
      </article>
    </main>
  );
}
