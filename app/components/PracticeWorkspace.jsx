"use client";

import { Eye, EyeOff, Trash2 } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { languageNames, selectLanguage } from "../../lib/languages.js";
import CopyCodeButton from "./CopyCodeButton.jsx";
import ExerciseCodePanel from "./ExerciseCodePanel.jsx";
import ExerciseLibrary from "./ExerciseLibrary.jsx";

const CodeEditor = dynamic(() => import("./CodeEditor.jsx"), {
  ssr: false,
  loading: () => <div className="code-editor editor-loading" role="status">Loading editor…</div>,
});

async function exerciseRequest(id, options, { attempt = "", hostedCheck = false } = {}) {
  const exerciseUrl = "/api/exercises/" + encodeURIComponent(id);
  const url = exerciseUrl + (hostedCheck ? "/run" : attempt ? "?attempt=" + attempt : "");
  const response = await fetch(url, { cache: "no-store", ...options });
  let data;
  try {
    data = await response.json();
  } catch {
    if (response.status === 429) throw new Error("Check limit reached. Try again in a moment.");
    throw new Error("Could not reach the practice app.");
  }
  if (!response.ok) throw new Error(data.error ?? "The practice app returned an error.");
  return data;
}

function draftKey(id) {
  return "one-small-refactor:draft:" + id;
}

function readDraft(id, starter) {
  try {
    const draft = window.localStorage.getItem(draftKey(id));
    return { code: draft ?? starter, status: draft === null ? "ready" : "saved" };
  } catch {
    return { code: starter, status: "unavailable" };
  }
}

function formatCheckTime(milliseconds) {
  if (!Number.isFinite(milliseconds) || milliseconds < 0) return null;
  if (milliseconds < 1) return "<1 ms";
  if (milliseconds < 1000) return `${Math.round(milliseconds)} ms`;
  return `${(milliseconds / 1000).toFixed(2)} s`;
}

function PromptText({ text }) {
  return text.split(/\n\s*\n/).map((block, index) => {
    if (/^https:\/\/leetcode\.com\/problems\/[a-z0-9-]+\/?$/i.test(block)) {
      return null;
    }
    const preserveLines = /^(?:[ \t]{2,}|[-*] )/m.test(block);
    return <p key={index}>{preserveLines ? block : block.replace(/\s*\n[ \t]*/g, " ")}</p>;
  });
}

export default function PracticeWorkspace({ groups, initial, initialExercise, localRunner, hostedPractice, libraryTitle = initial.topic }) {
  const [selected, setSelected] = useState(initial);
  const [exercise, setExercise] = useState(initialExercise);
  const [code, setCode] = useState(initialExercise.code);
  const [editorRevision, setEditorRevision] = useState(0);
  const [pending, setPending] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [attemptNotice, setAttemptNotice] = useState("");
  const [draftStatus, setDraftStatus] = useState(hostedPractice ? "loading" : "ready");
  const [hintVisible, setHintVisible] = useState(false);
  const [libraryCollapsed, setLibraryCollapsed] = useState(false);
  const [instructionsCollapsed, setInstructionsCollapsed] = useState(false);
  const prompt = useRef(null);
  const attemptActions = useRef(null);

  const dirty = code !== exercise.code;
  const unsaved = dirty && (!hostedPractice || draftStatus !== "saved");
  const archived = exercise.attempt !== exercise.latest;
  const disabled = Boolean(pending) || archived || draftStatus === "loading";
  const previousAttempts = Math.max(0, exercise.attempts.length - 1);
  const languages = Object.keys(selected.variants);
  const exerciseId = selected.variants[exercise.language];
  const initialExerciseId = initial.variants[initialExercise.language];
  const initialCode = initialExercise.code;
  const canRun = localRunner || (hostedPractice && exercise.language === "python");
  const instructionsToggleLabel = instructionsCollapsed ? "Show instructions" : "Hide instructions";

  useEffect(() => {
    if (!hostedPractice) return;
    const draft = readDraft(initialExerciseId, initialCode);
    setCode(draft.code);
    setDraftStatus(draft.status);
    setEditorRevision((revision) => revision + 1);
  }, [hostedPractice, initialExerciseId, initialCode]);

  useEffect(() => {
    if (!unsaved) return;
    function warnBeforeLeaving(event) {
      event.preventDefault();
      event.returnValue = "";
    }
    window.addEventListener("beforeunload", warnBeforeLeaving);
    return () => window.removeEventListener("beforeunload", warnBeforeLeaving);
  }, [unsaved]);

  function applyExercise(next) {
    setExercise(next);
    setCode(next.code);
  }

  async function openExercise(item, language = selectLanguage(item, exercise.language), attempt = "") {
    if (pending) return;
    if (unsaved && !window.confirm("Leave this attempt and discard its unsaved edits?")) return;
    setPending("open");
    setError("");
    setAttemptNotice("");

    try {
      const id = item.variants[language];
      const next = await exerciseRequest(id, undefined, { attempt });
      if (hostedPractice) {
        const draft = readDraft(id, next.code);
        setExercise(next);
        setCode(draft.code);
        setDraftStatus(draft.status);
      } else {
        applyExercise(next);
      }
      if (selected.id !== item.id || exercise.language !== language) {
        setHintVisible(false);
        if (prompt.current) prompt.current.scrollTop = 0;
      }
      setSelected(item);
      setResult(null);
      setEditorRevision((revision) => revision + 1);

      const url = new URL(window.location.href);
      url.searchParams.set("exercise", item.id);
      url.searchParams.set("language", language);
      url.searchParams.set("topic", item.topic);
      window.history.replaceState(null, "", url);
    } catch (failure) {
      setError(failure.message);
    } finally {
      setPending(null);
    }
  }

  async function submit(action) {
    if (disabled || (!localRunner && (action !== "run" || !canRun))) return;
    setPending(action);
    setError("");
    setAttemptNotice("");
    if (action !== "save") setResult(null);

    try {
      const hostedCheck = !localRunner;
      const next = await exerciseRequest(exerciseId, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(hostedCheck ? { code } : { action, code, version: exercise.version }),
      }, { hostedCheck });
      if (localRunner) applyExercise(next.exercise);
      if (next.result) setResult(next.result);
      if (action === "reset") setEditorRevision((revision) => revision + 1);
    } catch (failure) {
      setError(failure.message);
    } finally {
      setPending(null);
    }
  }

  function changeCode(nextCode) {
    setCode(nextCode);
    setResult(null);
    setAttemptNotice("");
    if (!hostedPractice) return;

    try {
      if (nextCode === exercise.code) {
        window.localStorage.removeItem(draftKey(exerciseId));
        setDraftStatus("ready");
      } else {
        window.localStorage.setItem(draftKey(exerciseId), nextCode);
        setDraftStatus("saved");
      }
    } catch {
      setDraftStatus("unavailable");
    }
  }

  async function deleteAttempts(deleteAll) {
    const count = deleteAll ? exercise.attempts.length : previousAttempts;
    if (pending || count < 1) return;
    const noun = count === 1 ? "attempt" : "attempts";
    const language = languageNames[exercise.language];
    const selection = deleteAll ? `all saved ${language} attempts` : `${count} previous ${language} ${noun}`;
    const outcome = deleteAll
      ? "The editor will reopen the starter code." + (dirty ? " Your unsaved draft will also be discarded." : "")
      : `Attempt ${exercise.latest} will be kept.`;
    if (!window.confirm(`Permanently delete ${selection} for this exercise? ${outcome}`)) return;

    if (attemptActions.current) {
      attemptActions.current.open = false;
      attemptActions.current.querySelector("summary").focus();
    }
    const action = deleteAll ? "delete-all" : "delete-previous";
    setPending(action);
    setError("");
    setAttemptNotice("");
    try {
      const next = await exerciseRequest(exerciseId, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, attempts: exercise.attempts }),
      });
      if (archived || (deleteAll && !next.warning)) {
        applyExercise(next.exercise);
        setEditorRevision((revision) => revision + 1);
        setResult(null);
      } else {
        setExercise((current) => ({
          ...current,
          attempts: next.exercise.attempts,
          latest: next.exercise.latest,
        }));
      }
      if (next.warning) setError(next.warning);
      else if (deleteAll) setAttemptNotice(next.exercise.attempts.length ? "A new attempt is available" : "All attempts deleted");
      else setAttemptNotice("Previous attempts deleted");
    } catch (failure) {
      setError(failure.message);
    } finally {
      setPending(null);
    }
  }

  let outputState = "Ready";
  let outputText = "Run checks to see your results.";
  const checkTime = result?.passed ? formatCheckTime(result.durationMs) : null;
  if (pending === "run") {
    outputState = "Running";
    outputText = "Running checks…";
  } else if (result) {
    outputState = result.passed ? "Passed" : "Failed";
    outputText = result.output || (result.passed ? "All checks passed." : "Checks failed.");
  }

  let saveStatus = [archived ? "Archived attempt" : dirty ? "Unsaved edits" : exercise.attempt ? "Saved locally" : "", attemptNotice].filter(Boolean).join(" · ");
  if (hostedPractice) {
    if (draftStatus === "saved") saveStatus = "Draft saved in this browser.";
    else if (draftStatus === "unavailable") saveStatus = "Browser storage is unavailable. Copy your draft before leaving.";
    else saveStatus = "Drafts save in this browser.";
    if (!canRun) saveStatus += " Online checks are available for Python.";
  } else if (!localRunner) {
    saveStatus = "Copy your draft before leaving. Run checks and save attempts in the local app.";
  }

  return (
    <div className="app">
      <div className="workspace" data-library-collapsed={libraryCollapsed}>
        <ExerciseLibrary
          groups={groups}
          activeId={selected.id}
          title={libraryTitle}
          disabled={Boolean(pending)}
          collapsed={libraryCollapsed}
          onToggle={() => setLibraryCollapsed((collapsed) => !collapsed)}
          onSelect={(item) => {
            if (item.id !== selected.id) void openExercise(item);
          }}
        />

        <main className="main-area">
          <div className="exercise-header">
            <p className="exercise-category">{selected.topic}</p>
            <h1>{selected.title}</h1>
          </div>

          {error ? <p className="error-message" role="alert">{error}</p> : null}

          <div
            className="work-panels"
            aria-busy={pending === "open"}
            data-instructions-collapsed={instructionsCollapsed}
          >
            <section className="panel prompt-panel" aria-labelledby="prompt-title">
              <div className="panel-toolbar prompt-toolbar">
                <h2 id="prompt-title" hidden={instructionsCollapsed}>Instructions</h2>
                {selected.difficulty ? (
                  <span className="difficulty" data-difficulty={selected.difficulty.toLowerCase()} hidden={instructionsCollapsed}>
                    {selected.difficulty}
                  </span>
                ) : null}
                <button
                  className="secondary-button instructions-toggle"
                  type="button"
                  aria-label={instructionsToggleLabel}
                  aria-controls="exercise-instructions"
                  aria-expanded={!instructionsCollapsed}
                  title={instructionsToggleLabel}
                  onClick={() => setInstructionsCollapsed((collapsed) => !collapsed)}
                >
                  {instructionsCollapsed ? <Eye size={16} aria-hidden="true" /> : <EyeOff size={16} aria-hidden="true" />}
                </button>
              </div>
              <div className="prompt-content" id="exercise-instructions" ref={prompt} hidden={instructionsCollapsed}>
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
                  <h2 id="editor-title">{exercise.sourceFile}</h2>
                  <div className="editor-options">
                    {languages.length > 1 ? (
                      <select
                        aria-label="Language"
                        value={exercise.language}
                        disabled={Boolean(pending)}
                        onChange={(event) => openExercise(selected, event.target.value)}
                      >
                        {languages.map((language) => (
                          <option key={language} value={language}>{languageNames[language]}</option>
                        ))}
                      </select>
                    ) : <span className="editor-language">{languageNames[exercise.language]}</span>}
                    {exercise.attempts.length > 0 ? (
                      <select
                        aria-label="View attempt"
                        value={exercise.attempt ?? ""}
                        disabled={Boolean(pending)}
                        onChange={(event) => openExercise(selected, exercise.language, event.target.value)}
                      >
                        {exercise.attempts.map((number) => (
                          <option key={number} value={number}>
                            {"Attempt " + number + (number === exercise.latest ? " (current)" : "")}
                          </option>
                        ))}
                      </select>
                    ) : <span className="starter-label">Starter code</span>}
                    {exercise.attempts.length > 0 ? (
                      <details className="attempt-actions" key={exerciseId} ref={attemptActions}>
                        <summary className="secondary-button attempt-actions-toggle" aria-label="Attempt deletion options" title="Attempt deletion options">
                          <Trash2 size={16} aria-hidden="true" />
                        </summary>
                        <div className="attempt-actions-menu">
                          {previousAttempts > 0 ? (
                            <button type="button" className="quiet-button" disabled={Boolean(pending)} onClick={() => deleteAttempts(false)}>
                              Delete previous attempts
                            </button>
                          ) : null}
                          <button type="button" className="quiet-button" disabled={Boolean(pending)} onClick={() => deleteAttempts(true)}>
                            Delete all attempts
                          </button>
                        </div>
                      </details>
                    ) : null}
                    <CopyCodeButton code={code} label="Copy all editor code" key={editorRevision} />
                  </div>
                </div>

                <CodeEditor
                  key={editorRevision}
                  exerciseId={exerciseId}
                  language={exercise.language}
                  sourceFile={exercise.sourceFile}
                  initialCode={code}
                  readOnly={disabled}
                  javaAssistance={localRunner}
                  onChange={changeCode}
                  onSave={localRunner ? () => submit("save") : undefined}
                  onRun={canRun ? () => submit("run") : undefined}
                />

                <div className="editor-actions">
                  <span className="save-status" aria-live="polite">{saveStatus}</span>
                  {canRun ? (
                    <div className="action-buttons">
                      {localRunner ? (
                        <>
                          <button type="button" className="quiet-button" disabled={disabled} onClick={() => submit("reset")}>
                            {pending === "reset" ? "Starting…" : "Fresh attempt"}
                          </button>
                          <button type="button" className="secondary-button" disabled={disabled || !dirty} onClick={() => submit("save")}>
                            {pending === "save" ? "Saving…" : "Save"}
                          </button>
                        </>
                      ) : null}
                      <button type="button" className="primary-button" disabled={disabled} onClick={() => submit("run")}>
                        <span aria-hidden="true">▶</span> {pending === "run" ? "Running…" : "Run checks"}
                      </button>
                    </div>
                  ) : null}
                </div>
              </section>

              <ExerciseCodePanel key={`solution-${exerciseId}`} exerciseId={exerciseId} kind="solution" />

              {canRun ? (
                <section className="panel output-panel" aria-labelledby="output-title">
                  <div className="panel-toolbar">
                    <h2 id="output-title">Check output</h2>
                    <div className="output-summary" role="status">
                      <span className={"output-status " + outputState.toLowerCase()}>{outputState}</span>
                      {checkTime ? <span className="output-check-time">Check time {checkTime}</span> : null}
                    </div>
                  </div>
                  <pre className={"check-output " + (result || pending === "run" ? "has-output" : "")}>{outputText}</pre>
                </section>
              ) : null}

              <ExerciseCodePanel
                key={`checks-${exerciseId}`}
                exerciseId={exerciseId}
                kind="checks"
                failed={result?.passed === false}
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
