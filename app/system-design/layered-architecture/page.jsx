import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { isLocalHost } from "../../../lib/practice.js";

export const metadata = { title: "Layered architecture" };

const layers = [
  { name: "Presentation", responsibility: "Receives input and shows the result." },
  { name: "Business logic", responsibility: "Applies the rules and decides what happens." },
  { name: "Data access", responsibility: "Reads and saves records." },
];

export default async function LayeredArchitecture() {
  if (!isLocalHost((await headers()).get("host"))) notFound();

  return (
    <main className="practice-home architecture-article">
      <Link className="library-topics-link" href="/system-design#architecture-topics">
        <span aria-hidden="true">← </span>Architecture topics
      </Link>

      <article aria-labelledby="layered-architecture-title">
        <header>
          <h1 id="layered-architecture-title">Layered architecture</h1>
          <p>A checkout collects an order, calculates its price, and saves it. Layered architecture gives each of those jobs a place in the code.</p>
        </header>

        <section aria-labelledby="three-layers">
          <h2 id="three-layers">The three layers</h2>
          <figure className="architecture-diagram layer-diagram" aria-labelledby="layer-flow">
            <ol role="list">
              {layers.map(({ name, responsibility }, index) => (
                <li key={name}>
                  <div className="architecture-diagram-item">
                    <strong>{name}</strong>
                    <span>{responsibility}</span>
                  </div>
                  {index < layers.length - 1 ? <span className="layer-arrow" aria-hidden="true">↓</span> : null}
                </li>
              ))}
            </ol>
            <figcaption id="layer-flow">A request moves down through the layers. The result returns through the same layers.</figcaption>
          </figure>
          <p>These layers can be parts of one application. Each uses the layer below it in this example. <a href="https://martinfowler.com/bliki/PresentationDomainDataLayering.html">Martin Fowler’s guide to layering</a></p>
        </section>

        <section aria-labelledby="checkout-example">
          <h2 id="checkout-example">Follow a checkout</h2>
          <ol className="architecture-steps">
            <li>The customer clicks <strong>Place order</strong>. The checkout screen passes the basket to the business logic.</li>
            <li>The business logic checks the quantities, applies the loyalty discount, and asks the data access layer to save the order.</li>
            <li>The data access layer saves the order and supplies its ID. The checkout screen receives that ID in the result and shows a confirmation.</li>
          </ol>
          <p>When the store changes the discount, you know to look in the business logic. When it changes the confirmation screen, you look in presentation. The extra handoffs are most useful when those responsibilities are substantial enough to change independently.</p>
        </section>

        <section aria-labelledby="layer-self-check">
          <h2 id="layer-self-check">Check your understanding</h2>
          <p>The store changes its loyalty discount, updates the wording on the confirmation screen, and renames a database column. Which layer would you look in first for each change?</p>
          <details className="panel design-prompt architecture-self-check">
            <summary>Show answers</summary>
            <ul>
              <li><strong>Business logic.</strong> The loyalty discount is a pricing rule.</li>
              <li><strong>Presentation.</strong> The screen controls the confirmation wording.</li>
              <li><strong>Data access.</strong> Reading and writing the renamed column belongs with the database code.</li>
            </ul>
          </details>
        </section>
      </article>
    </main>
  );
}
