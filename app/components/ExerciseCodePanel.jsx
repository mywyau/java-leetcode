"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { languageNames } from "../../lib/languages.js";
import CopyCodeButton from "./CopyCodeButton.jsx";

const ReadOnlyCode = dynamic(() => import("./CodeEditor.jsx").then((module) => module.ReadOnlyCode), {
  ssr: false,
  loading: () => <div className="code-editor editor-loading" role="status">Loading viewer…</div>,
});

const panelText = {
  solution: {
    label: "solution",
    loading: "Loading solution…",
    error: "Could not load the reference solution.",
    viewerLabel: "Reference code",
    copyLabel: "Copy reference solution",
  },
  checks: {
    label: "test cases",
    loading: "Loading test cases…",
    error: "Could not load the test cases.",
    viewerLabel: "Test case code",
    copyLabel: "Copy test cases",
  },
};

export default function ExerciseCodePanel({ exerciseId, kind, failed = false }) {
  const text = panelText[kind];
  const [source, setSource] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function loadCode(event) {
    if (!event.currentTarget.open || source || loading) return;
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`/api/exercises/${encodeURIComponent(exerciseId)}/${kind}`, { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setSource(data);
    } catch (failure) {
      setError(failure.message || text.error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <details className={`panel code-disclosure ${kind === "checks" ? "test-cases-panel" : "reference-panel"}`} onToggle={loadCode}>
      <summary>
        <span className="code-disclosure-show">Show {text.label}</span>
        <span className="code-disclosure-hide">Hide {text.label}</span>
      </summary>
      <div className="code-disclosure-content">
        {loading ? <p role="status">{text.loading}</p> : null}
        {error ? <p role="alert">{error}</p> : null}
        {source ? (
          <>
            <div className="panel-toolbar editor-toolbar">
              <h2>{source.fileName ?? `${languageNames[source.language]} reference solution`}</h2>
              <CopyCodeButton code={source.code} label={text.copyLabel} />
            </div>
            {failed ? <p>When Check output reports a line in {source.fileName}, use that line below to find the failing check.</p> : null}
            <ReadOnlyCode code={source.code} language={source.language} label={text.viewerLabel} />
          </>
        ) : null}
      </div>
    </details>
  );
}
