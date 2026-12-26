"use client";

import { EditorView } from "@codemirror/view";
import { vim } from "@replit/codemirror-vim";
import { basicSetup } from "codemirror";
import { useEffect, useRef, useState } from "react";

const starter = [
  "Release checklist",
  "Run the tests",
  "Remove this reminder",
  "Publish the update",
].join("\n");

const goal = [
  "Release checklist",
  "Run the tests",
  "Review the changes",
  "Publish the update",
].join("\n");

export default function VimExercise() {
  const host = useRef(null);
  const view = useRef(null);
  const [revision, setRevision] = useState(0);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    const editor = new EditorView({
      parent: host.current,
      doc: starter,
      extensions: [
        vim({ status: true }),
        basicSetup,
        EditorView.lineWrapping,
        EditorView.contentAttributes.of({
          "aria-label": "Vim editor",
          "aria-describedby": "vim-keyboard-help",
          autocapitalize: "off",
          spellcheck: "false",
        }),
        EditorView.updateListener.of((update) => {
          if (update.docChanged) setFeedback(null);
        }),
      ],
    });
    function keepEscapeInEditor(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
      }
    }
    editor.dom.addEventListener("keydown", keepEscapeInEditor);
    view.current = editor;
    return () => {
      view.current = null;
      editor.dom.removeEventListener("keydown", keepEscapeInEditor);
      editor.destroy();
    };
  }, [revision]);

  function checkEdits() {
    if (!view.current) return;
    const draft = view.current.state.doc.toString().trimEnd();
    if (draft === goal) {
      setFeedback({ passed: true, message: "Checklist complete. You deleted a line and inserted its replacement." });
    } else if (draft.split("\n").includes("Remove this reminder")) {
      setFeedback({ passed: false, message: "Delete the reminder line from the checklist." });
    } else {
      setFeedback({ passed: false, message: "Place Review the changes on its own line between Run the tests and Publish the update. Keep the heading and the other lines." });
    }
  }

  return (
    <div className="work-panels vim-exercise" data-instructions-collapsed="false">
      <section className="panel prompt-panel" aria-labelledby="vim-instructions">
        <header className="panel-toolbar">
          <h2 id="vim-instructions">Instructions</h2>
        </header>
        <div className="prompt-content vim-instructions">
          <div className="prompt-text">
            <p>Update the release checklist using Vim. Delete <strong>Remove this reminder</strong>, then add <strong>Review the changes</strong> between <strong>Run the tests</strong> and <strong>Publish the update</strong>.</p>
            <p>Click the editor to start in Normal mode. Press <kbd>Ctrl+[</kbd> to return to Normal mode after typing.</p>
          </div>
          <details className="vim-hint">
            <summary>Show Vim commands</summary>
            <ol>
              <li>Press <kbd>gg</kbd> to go to the top, then <kbd>2j</kbd> to move down two lines.</li>
              <li>Press <kbd>dd</kbd> to delete the reminder. Press <kbd>k</kbd> to move up to <strong>Run the tests</strong>.</li>
              <li>Press <kbd>o</kbd> to open a new line below it. Type <strong>Review the changes</strong>, then press <kbd>Ctrl+[</kbd>.</li>
            </ol>
          </details>
        </div>
      </section>

      <section className="panel editor-panel" aria-labelledby="vim-file">
        <header className="panel-toolbar editor-toolbar">
          <h2 id="vim-file">release-checklist.txt</h2>
          <span className="editor-language">Vim</span>
        </header>
        <div className="code-editor" ref={host} />
        <div className="code-status" id="vim-keyboard-help">Ctrl+[ then Tab to leave the editor</div>
        <div className="editor-actions">
          <p className={feedback?.passed ? "output-status passed" : "output-status"} role="status">{feedback?.message}</p>
          <div className="action-buttons">
            <button className="secondary-button" type="button" onClick={() => {
              setFeedback(null);
              setRevision((current) => current + 1);
            }}>Reset</button>
            <button className="primary-button" type="button" onClick={checkEdits}>Check edits</button>
          </div>
        </div>
      </section>
    </div>
  );
}
