import Link from "next/link";
import BigOQuiz from "./BigOQuiz.jsx";
import { pickQuestions } from "./questions.js";

export const dynamic = "force-dynamic";
export const metadata = { title: "Big O quiz" };

export default function BigOPage() {
  return (
    <main className="practice-home">
      <header className="topics-header">
        <h1>Big O quiz</h1>
        <Link className="library-topics-link" href="/">
          <span aria-hidden="true">← </span>Home
        </Link>
      </header>
      <p className="big-o-intro">
        Read each Java snippet and predict how its time or extra memory grows. Choose the tightest bound shown.
        Assume array access and arithmetic take constant time.
      </p>
      <BigOQuiz initialQuestions={pickQuestions()} />
    </main>
  );
}
