import SolutionPlayground from "./SolutionPlayground.jsx";

export const metadata = { title: "Design Playground" };

export default function PlaygroundPage() {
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
