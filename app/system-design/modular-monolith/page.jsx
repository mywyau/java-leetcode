import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { isLocalHost } from "../../../lib/practice.js";

export const metadata = { title: "Modular monolith" };

const modules = [
  { name: "Orders", responsibility: "Places orders and records purchases." },
  { name: "Inventory", responsibility: "Tracks stock and reserves items." },
  { name: "Receipts", responsibility: "Formats purchase confirmations." },
];

export default async function ModularMonolith() {
  if (!isLocalHost((await headers()).get("host"))) notFound();

  return (
    <main className="practice-home architecture-article">
      <Link className="library-topics-link" href="/system-design#architecture-topics">
        <span aria-hidden="true">← </span>Architecture topics
      </Link>

      <article aria-labelledby="modular-monolith-title">
        <header>
          <h1 id="modular-monolith-title">Modular monolith</h1>
          <p>A modular monolith ships as one application. Inside it, each module owns a feature with a clear boundary. <a href="https://shopify.engineering/deconstructing-monolith-designing-software-maximizes-developer-productivity">Shopify’s modular monolith example</a></p>
        </header>

        <section aria-labelledby="shop-modules">
          <h2 id="shop-modules">One shop application</h2>
          <figure className="architecture-diagram" aria-labelledby="module-boundary-caption">
            <div className="module-boundary">
              <strong>Shop application</strong>
              <ul role="list">
                {modules.map(({ name, responsibility }) => (
                  <li className="architecture-diagram-item" key={name}>
                    <strong>{name}</strong>
                    <span>{responsibility}</span>
                  </li>
                ))}
              </ul>
            </div>
            <figcaption id="module-boundary-caption">The outer box marks what the team deploys together.</figcaption>
          </figure>
        </section>

        <section aria-labelledby="order-example">
          <h2 id="order-example">Follow an order</h2>
          <ol className="architecture-steps">
            <li><strong>Orders</strong> receives the basket and asks Inventory to reserve the items.</li>
            <li><strong>Inventory</strong> checks stock and updates its records if enough items are available.</li>
            <li><strong>Orders</strong> records the purchase and asks <strong>Receipts</strong> to format a confirmation.</li>
          </ol>
          <p>Inventory owns the stock records and offers a reserve operation. Orders calls that operation, so Inventory can change how it stores stock while keeping the same way to reserve items. <a href="https://docs.spring.io/spring-modulith/reference/fundamentals.html">Spring’s guide to module boundaries</a></p>
        </section>

        <section aria-labelledby="modular-monolith-trade-off">
          <h2 id="modular-monolith-trade-off">The trade-off</h2>
          <p>The modules can call each other directly inside the application. A fix to the receipt format ships in a release of the whole shop.</p>
          <p>Inside each module, the code can still use presentation, business logic, and data access layers. <Link href="/system-design/layered-architecture">Layered architecture</Link></p>
        </section>

        <section aria-labelledby="module-self-check">
          <h2 id="module-self-check">Check your understanding</h2>
          <p>A customer orders the last item in stock. Which module changes the stock count? Later, the shop changes the wording on receipts. Which module changes, and what does the team deploy?</p>
          <details className="panel design-prompt architecture-self-check">
            <summary>Show answers</summary>
            <ul>
              <li><strong>Inventory</strong> changes the stock count when Orders asks it to reserve the item.</li>
              <li><strong>Receipts</strong> owns the wording. The team deploys the whole application with the change included.</li>
            </ul>
          </details>
        </section>
      </article>
    </main>
  );
}
