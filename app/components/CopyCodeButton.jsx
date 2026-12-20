"use client";

import { Copy } from "lucide-react";
import { useEffect, useState } from "react";

export default function CopyCodeButton({ code, label }) {
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (!feedback) return;
    const timeout = setTimeout(() => setFeedback(""), 2500);
    return () => clearTimeout(timeout);
  }, [feedback]);

  async function copyCode() {
    setFeedback("");
    try {
      await navigator.clipboard.writeText(code);
      setFeedback("Copied");
    } catch {
      setFeedback("Could not copy");
    }
  }

  return (
    <div className="copy-code-control">
      <button className="secondary-button copy-code-button" type="button" aria-label={label} title={label} onClick={copyCode}>
        <Copy size={16} aria-hidden="true" />
      </button>
      <span className="copy-code-feedback" role="status">{feedback}</span>
    </div>
  );
}
