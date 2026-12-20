import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { isLocalHost } from "../../lib/practice.js";
import SolutionPlayground from "./SolutionPlayground.jsx";

export const metadata = { title: "Design Playground" };

export default async function PlaygroundPage() {
  if (!isLocalHost((await headers()).get("host"))) notFound();

  return (
    <main className="practice-home">
      <header className="playground-heading">
        <h1>Design playground</h1>
        <p>Sketch any system by arranging components and connecting them to show how data moves.</p>
      </header>
      <SolutionPlayground />
    </main>
  );
}
