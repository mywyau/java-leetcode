"use client";

import { useState } from "react";
import { languageNames } from "../../lib/languages.js";

export default function ReferenceSolution({ exerciseId }) {
  const [solution, setSolution] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function loadSolution(event) {
    if (!event.currentTarget.open || solution || loading) return;
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`/api/exercises/${encodeURIComponent(exerciseId)}/solution`, { cache: "no-store" });
      const reference = await response.json();
      if (!response.ok) throw new Error(reference.error);
      setSolution(reference);
    } catch (failure) {
      setError(failure.message || "Could not load the reference solution.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <details className="panel reference-panel" onToggle={loadSolution}>
      <summary>
        <span className="reference-show">Show solution</span>
        <span className="reference-hide">Hide solution</span>
      </summary>
      <div className="reference-content">
        {loading ? <p role="status">Loading solution…</p> : null}
        {error ? <p role="alert">{error}</p> : null}
        {solution ? (
          <>
            <p>{languageNames[solution.language]} reference solution</p>
            <pre tabIndex={0} aria-label="Reference code"><code>{solution.code}</code></pre>
          </>
        ) : null}
      </div>
    </details>
  );
}
