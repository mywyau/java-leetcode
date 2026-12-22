"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { pickQuestions } from "./questions.js";

const ReadOnlyCode = dynamic(() => import("../components/CodeEditor.jsx").then((module) => module.ReadOnlyCode), {
  ssr: false,
  loading: () => <div className="code-editor editor-loading" role="status">Loading code…</div>,
});

export default function BigOQuiz({ initialQuestions }) {
  const [questions, setQuestions] = useState(initialQuestions);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState("");
  const [answers, setAnswers] = useState([]);
  const heading = useRef(null);
  const focusHeading = useRef(false);

  const question = questions[questionIndex];
  const answered = answers.length > questionIndex;

  useEffect(() => {
    if (focusHeading.current) {
      heading.current?.focus();
      focusHeading.current = false;
    }
  }, [questionIndex]);

  function submit(event) {
    event.preventDefault();
    if (answered) {
      focusHeading.current = true;
      setSelected("");
      setQuestionIndex(questionIndex + 1);
    } else if (selected) {
      setAnswers([...answers, selected]);
    }
  }

  if (!question) {
    const score = answers.filter((answer, index) => answer === questions[index].answer).length;
    return (
      <section className="panel big-o-card" aria-labelledby="big-o-results">
        <h2 id="big-o-results" tabIndex={-1} ref={heading}>Quiz complete</h2>
        <p>You answered <strong>{score} of {questions.length}</strong> correctly.</p>
        <div className="big-o-actions">
          <button className="primary-button" type="button" onClick={() => {
            focusHeading.current = true;
            setQuestions(pickQuestions());
            setAnswers([]);
            setSelected("");
            setQuestionIndex(0);
          }}>Try again</button>
        </div>
      </section>
    );
  }

  const correct = selected === question.answer;
  return (
    <form className="work-panels big-o-workspace" data-instructions-collapsed="false" aria-labelledby="big-o-question" onSubmit={submit}>
      <section className="panel prompt-panel" aria-labelledby="big-o-instructions">
        <header className="panel-toolbar">
          <h2 id="big-o-instructions">Instructions</h2>
          <span className="starter-label">Question {questionIndex + 1} of {questions.length}</span>
        </header>
        <div className="prompt-content big-o-instructions">
          <h3 id="big-o-question" tabIndex={-1} ref={heading}>{question.title}</h3>
          <p className="prompt-text">{question.context}</p>
        </div>
      </section>

      <div className="solution-panels">
        <section className="panel editor-panel big-o-code-panel" aria-labelledby="big-o-code-title">
          <header className="panel-toolbar editor-toolbar">
            <h2 id="big-o-code-title">Java snippet</h2>
            <span className="starter-label">Read only</span>
          </header>
          <ReadOnlyCode code={question.code} language="java" label="Java quiz code" />
        </section>

        <div className="panel big-o-card">
          <div>
            <fieldset className="big-o-choices" disabled={answered}>
              <legend>{question.prompt}</legend>
              <div className="big-o-options">
                {question.options.map((option) => (
                  <label key={option}>
                    <input type="radio" name="complexity" value={option} checked={selected === option} onChange={() => setSelected(option)} />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div role="status">
              {answered ? (
                <div className="big-o-feedback" data-correct={correct}>
                  <strong>{correct ? "Correct! " : "The answer is "}{question.answer}.</strong>
                  <p>{question.explanation}</p>
                </div>
              ) : null}
            </div>
          </div>
          <div className="big-o-actions">
            <button className="primary-button" type="submit" disabled={!selected}>
              {answered ? (questionIndex + 1 === questions.length ? "See results" : "Next question") : "Check answer"}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
