import Link from "next/link";
import VimExercise from "./VimExercise.jsx";

export const metadata = { title: "Vim practice" };

export default function VimPractice() {
  return (
    <main className="practice-home">
      <header className="topics-header">
        <h1>Vim practice</h1>
        <Link className="library-topics-link" href="/topics">
          <span aria-hidden="true">← </span>Practice
        </Link>
      </header>
      <VimExercise />
    </main>
  );
}
