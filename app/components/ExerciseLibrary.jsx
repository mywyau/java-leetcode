"use client";

import { useEffect, useRef, useState } from "react";
import { matchesTerms, searchTerms } from "../../lib/topics.js";

export default function ExerciseLibrary({ groups, activeId, title, disabled, collapsed, onToggle, onSelect }) {
  const [search, setSearch] = useState("");
  const list = useRef(null);
  const activeButton = useRef(null);
  const terms = searchTerms(search);
  let precedingCount = 0;
  const filteredGroups = groups.map(({ label, exercises }) => {
    const numbered = exercises.map((exercise, index) => ({ exercise, number: precedingCount + index + 1 }));
    precedingCount += exercises.length;
    return {
      label,
      exercises: numbered.filter(({ exercise: { title, id, topic, variants } }) =>
        matchesTerms([title, id, topic, ...Object.values(variants)].join(" "), terms),
      ),
    };
  }).filter(({ exercises }) => exercises.length > 0);
  const count = filteredGroups.reduce((total, { exercises }) => total + exercises.length, 0);

  useEffect(() => {
    if (!list.current || !activeButton.current) return;
    const viewport = list.current.getBoundingClientRect();
    const button = activeButton.current.getBoundingClientRect();
    if (button.top < viewport.top || button.bottom > viewport.bottom) {
      list.current.scrollTop += button.top - viewport.top - viewport.height / 2 + button.height / 2;
    }
  }, [activeId]);

  const toggleLabel = collapsed ? "Show exercises" : "Hide exercises";

  return (
    <aside className="library" aria-label="Exercises" data-collapsed={collapsed}>
      <div className="library-heading">
        <h2 hidden={collapsed}>{title}</h2>
        <div className="library-heading-actions">
          <span className="exercise-count" aria-live="polite" hidden={collapsed}>{count}</span>
          <button
            type="button"
            className="secondary-button library-toggle"
            aria-label={toggleLabel}
            aria-controls="exercise-library-content"
            aria-expanded={!collapsed}
            title={toggleLabel}
            onClick={onToggle}
          >
            <span className="library-toggle-icon" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="library-content" id="exercise-library-content" hidden={collapsed}>
        <div className="library-filters">
          <label className="search-field">
            <span aria-hidden="true" className="search-icon" />
            <span className="sr-only">Search exercises</span>
            <input type="search" placeholder="Search exercises…" value={search} onChange={(event) => setSearch(event.target.value)} />
          </label>
          <a className="library-topics-link" href="/topics">Change topic <span aria-hidden="true">→</span></a>
        </div>

        <nav className="exercise-list" aria-label="Exercises" ref={list}>
          {count === 0 ? <p className="no-results">No exercises match your search.</p> : filteredGroups.map(({ label, exercises }) => (
            <div key={label ?? title}>
              {label ? <h3 className="exercise-group-heading">{label}</h3> : null}
              <ol>
                {exercises.map(({ exercise, number }) => (
                  <li key={exercise.id} value={number}>
                    <button
                      type="button"
                      className="exercise-link"
                      aria-current={exercise.id === activeId ? "page" : undefined}
                      ref={exercise.id === activeId ? activeButton : null}
                      disabled={disabled}
                      onClick={() => onSelect(exercise)}
                    >
                      <span className="exercise-number" aria-hidden="true">{number}.</span>
                      <span>{exercise.title}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </nav>
      </div>
    </aside>
  );
}
