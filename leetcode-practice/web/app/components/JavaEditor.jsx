"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { acceptCompletion } from "@codemirror/autocomplete";
import { indentWithTab } from "@codemirror/commands";
import { java } from "@codemirror/lang-java";
import { HighlightStyle, indentUnit, syntaxHighlighting } from "@codemirror/language";
import { Compartment, EditorState, Prec } from "@codemirror/state";
import { EditorView, keymap } from "@codemirror/view";
import { tags } from "@lezer/highlight";
import { basicSetup } from "codemirror";
import { javaAssist } from "./java-assist.js";

const javaHighlighting = syntaxHighlighting(HighlightStyle.define([
  { tag: [tags.keyword, tags.modifier], class: "syntax-keyword" },
  { tag: [tags.typeName, tags.className, tags.namespace], class: "syntax-type" },
  { tag: tags.function(tags.variableName), class: "syntax-method" },
  { tag: [tags.string, tags.character], class: "syntax-string" },
  { tag: [tags.number, tags.bool, tags.null], class: "syntax-literal" },
  { tag: tags.comment, class: "syntax-comment" },
]));

function editability(readOnly) {
  return [
    EditorState.readOnly.of(readOnly),
    EditorView.editable.of(!readOnly),
    EditorView.contentAttributes.of({ "aria-readonly": String(readOnly) }),
  ];
}

export default function JavaEditor({ exerciseId, initialCode, readOnly, onChange, onSave, onRun }) {
  const host = useRef(null);
  const view = useRef(null);
  const callbacks = useRef({ onChange, onSave, onRun, readOnly });
  const [source] = useState(() => initialCode);
  const [access] = useState(() => new Compartment());
  const [position, setPosition] = useState("Ln 1, Col 1");
  const [assistUnavailable, setAssistUnavailable] = useState(false);

  useLayoutEffect(() => {
    callbacks.current = { onChange, onSave, onRun, readOnly };
  }, [onChange, onSave, onRun, readOnly]);

  useEffect(() => {
    const lineBreak = source.includes("\r\n") ? "\r\n" : "\n";
    const assist = javaAssist(exerciseId, setAssistUnavailable);
    const editor = new EditorView({
      parent: host.current,
      doc: source,
      extensions: [
        basicSetup,
        java(),
        javaHighlighting,
        assist.extensions,
        EditorView.lineWrapping,
        EditorState.tabSize.of(4),
        indentUnit.of("    "),
        access.of(editability(callbacks.current.readOnly)),
        EditorView.contentAttributes.of({
          "aria-label": "Edit Solution.java",
          "aria-describedby": "editor-keyboard-help",
          autocapitalize: "off",
          autocomplete: "off",
          tabindex: "0",
        }),
        Prec.high(keymap.of([
          { key: "Mod-s", run: () => { callbacks.current.onSave(); return true; } },
          { key: "Mod-Enter", run: () => { callbacks.current.onRun(); return true; } },
          { key: "Tab", run: acceptCompletion },
          indentWithTab,
        ])),
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            const doc = update.state.doc;
            callbacks.current.onChange(doc.sliceString(0, doc.length, lineBreak));
          }
          if (update.docChanged || update.selectionSet) {
            const cursor = update.state.selection.main.head;
            const line = update.state.doc.lineAt(cursor);
            setPosition("Ln " + line.number + ", Col " + (cursor - line.from + 1));
          }
        }),
      ],
    });
    view.current = editor;
    return () => {
      view.current = null;
      assist.dispose();
      editor.destroy();
    };
  }, [access, exerciseId, source]);

  useEffect(() => {
    view.current?.dispatch({ effects: access.reconfigure(editability(readOnly)) });
  }, [access, readOnly]);

  return (
    <>
      <div className="code-editor" ref={host} />
      <div className="code-status">
        <span>{assistUnavailable ? position + " · Live Java checks unavailable" : position}</span>
        <span id="editor-keyboard-help">Esc then Tab to leave the editor</span>
      </div>
    </>
  );
}
