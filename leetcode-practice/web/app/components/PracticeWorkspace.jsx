"use client";

import { useEffect, useRef, useState } from "react";
import ExerciseLibrary from "./ExerciseLibrary.jsx";

async function exerciseRequest(id, options, attempt = "") {
  const url = "/api/exercises/" + encodeURIComponent(id) + (attempt ? "?attempt=" + attempt : "");
  const response = await fetch(url, { cache: "no-store", ...options });
  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error("Could not reach the local practice runner.");
  }
  if (!response.ok) throw new Error(data.error ?? "The local runner returned an error.");
  return data;
}

function PromptText({ text }) {
  return text.split(/\n\s*\n/).map((block, index) => {
    if (/^https:\/\/leetcode\.com\/problems\/[a-z0-9-]+\/?$/i.test(block)) {
      return <p key={index}><a href={block} target="_blank" rel="noreferrer">View on LeetCode</a></p>;
    }
    const preserveLines = /^(?:[ \t]{2,}|[-*] )/m.test(block);
    return <p key={index}>{preserveLines ? block : block.replace(/\s*\n[ \t]*/g, " ")}</p>;
  });
}

export default function PracticeWorkspace({ catalog, initial, initialExercise }) {
  const [selected, setSelected] = useState(initial);
  const [exercise, setExercise] = useState(initialExercise);
  const [code, setCode] = useState(initialExercise.code);
  const [pending, setPending] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [hintVisible, setHintVisible] = useState(false);
  const gutter = useRef(null);
  const editor = useRef(null);
  const prompt = useRef(null);

  const dirty = code !== exercise.code;
  const archived = exercise.attempt !== exercise.latest;
  const disabled = Boolean(pending) || archived;
  const lineCount = code.split("\n").length;

  useEffect(() => {
    if (!dirty) return;
    function warnBeforeLeaving(event) {
      event.preventDefault();
      event.returnValue = "";
    }
    window.addEventListener("beforeunload", warnBeforeLeaving);
    return () => window.removeEventListener("beforeunload", warnBeforeLeaving);
  }, [dirty]);

  function applyExercise(next) {
    setExercise(next);
    setCode(next.code);
  }

  async function openExercise(item, attempt = "") {
    if (pending) return;
    if (dirty && !window.confirm("Leave this attempt and discard its unsaved edits?")) return;
    setPending("open");
    setError("");

    try {
      const next = await exerciseRequest(item.id, undefined, attempt);
      applyExercise(next);
      if (selected.id !== item.id) {
        setHintVisible(false);
        if (prompt.current) prompt.current.scrollTop = 0;
      }
      setSelected(item);
      setResult(null);
      if (gutter.current) gutter.current.scrollTop = 0;
      if (editor.current) editor.current.scrollTop = 0;

      const url = new URL(window.location.href);
      url.searchParams.set("exercise", item.id);
      window.history.replaceState(null, "", url);
    } catch (failure) {
      setError(failure.message);
    } finally {
      setPending(null);
    }
  }

  async function submit(action) {
    if (disabled) return;
    setPending(action);
    setError("");
    if (action !== "save") setResult(null);

    try {
      const next = await exerciseRequest(selected.id, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, code, version: exercise.version }),
      });
      applyExercise(next.exercise);
      if (next.result) setResult(next.result);
      if (action === "reset") {
        if (gutter.current) gutter.current.scrollTop = 0;
        if (editor.current) editor.current.scrollTop = 0;
      }
    } catch (failure) {
      setError(failure.message);
    } finally {
      setPending(null);
    }
  }

  function handleEditorKey(event) {
    if (!event.metaKey && !event.ctrlKey) return;
    if (event.key === "Enter" || event.key.toLowerCase() === "s") {
      event.preventDefault();
      void submit(event.key === "Enter" ? "run" : "save");
    }
  }

  let outputState = "Ready";
  let outputText = "Run checks to see your results.";
  if (pending === "run") {
    outputState = "Running";
    outputText = "Compiling and running checks…";
  } else if (result) {
    outputState = result.passed ? "Passed" : "Failed";
    outputText = result.output || (result.passed ? "All checks passed." : "Checks failed.");
  }

  return (
    <div className="app">
      <div className="workspace">
        <ExerciseLibrary
          catalog={catalog}
          activeId={selected.id}
          disabled={Boolean(pending)}
          onSelect={(item) => {
            if (item.id !== selected.id) void openExercise(item);
          }}
        />

        <main className="main-area">
          <div className="exercise-header">
            <p className="exercise-category">{selected.topic}</p>
            <h1>{selected.title}</h1>
            {selected.difficulty ? <span className="difficulty">{selected.difficulty}</span> : null}
          </div>

          {error ? <p className="error-message" role="alert">{error}</p> : null}

          <div className="work-panels" aria-busy={pending === "open"}>
            <section className="panel prompt-panel" aria-labelledby="prompt-title">
              <div className="panel-toolbar"><h2 id="prompt-title">Instructions</h2></div>
              <div className="prompt-content" ref={prompt}>
                <div className="prompt-text"><PromptText text={exercise.prompt} /></div>
                {exercise.hint ? (
                  <div className="hint-area">
                    <button
                      className="hint-button"
                      type="button"
                      aria-expanded={hintVisible}
                      aria-controls="exercise-hint"
                      onClick={() => setHintVisible((visible) => !visible)}
                    >
                      <span aria-hidden="true">{hintVisible ? "−" : "+"}</span>
                      {hintVisible ? "Hide hint" : "Show hint"}
                    </button>
                    <div id="exercise-hint" className="hint-content" hidden={!hintVisible}>
                      <PromptText text={exercise.hint} />
                    </div>
                  </div>
                ) : null}
              </div>
            </section>

            <div className="solution-panels">
              <section className="panel editor-panel" aria-labelledby="editor-title">
                <div className="panel-toolbar editor-toolbar">
                  <h2 id="editor-title">Solution.java</h2>
                  {exercise.attempts.length > 0 ? (
                    <label className="attempt-picker">
                      <span className="sr-only">View attempt</span>
                      <select
                        value={exercise.attempt ?? ""}
                        disabled={Boolean(pending)}
                        onChange={(event) => openExercise(selected, event.target.value)}
                      >
                        {exercise.attempts.map((number) => (
                          <option key={number} value={number}>
                            {"Attempt " + number + (number === exercise.latest ? " (current)" : "")}
                          </option>
                        ))}
                      </select>
                    </label>
                  ) : <span className="starter-label">Starter code</span>}
                </div>

                <div className="code-editor">
                  <pre className="line-numbers" ref={gutter} aria-hidden="true">
                    {Array.from({ length: lineCount }, (_, index) => index + 1).join("\n")}
                  </pre>
                  <textarea
                    ref={editor}
                    aria-label="Edit Solution.java"
                    value={code}
                    readOnly={disabled}
                    onChange={(event) => {
                      setCode(event.target.value);
                      if (result) setResult(null);
                    }}
                    onScroll={(event) => {
                      if (gutter.current) gutter.current.scrollTop = event.currentTarget.scrollTop;
                    }}
                    onKeyDown={handleEditorKey}
                    autoCapitalize="off"
                    autoComplete="off"
                    spellCheck={false}
                    wrap="off"
                  />
                </div>

                <div className="editor-actions">
                  <span className="save-status" aria-live="polite">
                    {archived ? "Archived attempt" : dirty ? "Unsaved edits" : exercise.attempt ? "Saved locally" : ""}
                  </span>
                  <div className="action-buttons">
                    <button type="button" className="quiet-button" disabled={disabled} onClick={() => submit("reset")}>
                      {pending === "reset" ? "Starting…" : "Fresh attempt"}
                    </button>
                    <button type="button" className="secondary-button" disabled={disabled || !dirty} onClick={() => submit("save")}>
                      {pending === "save" ? "Saving…" : "Save"}
                    </button>
                    <button type="button" className="primary-button" disabled={disabled} onClick={() => submit("run")}>
                      <span aria-hidden="true">▶</span> {pending === "run" ? "Running…" : "Run checks"}
                    </button>
                  </div>
                </div>
              </section>

              <section className="panel output-panel" aria-labelledby="output-title">
                <div className="panel-toolbar">
                  <h2 id="output-title">Check output</h2>
                  <span className={"output-status " + outputState.toLowerCase()} role="status">{outputState}</span>
                </div>
                <pre className={"check-output " + (result || pending === "run" ? "has-output" : "")}>{outputText}</pre>
              </section>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
