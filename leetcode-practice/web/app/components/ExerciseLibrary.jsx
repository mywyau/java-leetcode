"use client";

import { useEffect, useRef, useState } from "react";

export default function ExerciseLibrary({ catalog, initialTopic, activeId, disabled, collapsed, onToggle, onSelect }) {
  const [search, setSearch] = useState("");
  const [topic, setTopic] = useState(initialTopic);
  const list = useRef(null);
  const activeButton = useRef(null);
  const topics = Array.from(new Set(catalog.map((exercise) => exercise.topic)));
  const query = search.trim().toLowerCase();
  const filtered = catalog.filter((exercise) =>
    (!topic || exercise.topic === topic)
    && (!query || (exercise.title + " " + exercise.id + " " + exercise.topic).toLowerCase().includes(query)),
  );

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
        <h2 hidden={collapsed}>Exercises</h2>
        <div className="library-heading-actions">
          <span className="exercise-count" aria-live="polite" hidden={collapsed}>{filtered.length}</span>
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
          <label className="sr-only" htmlFor="topic">Filter by topic</label>
          <select id="topic" value={topic} onChange={(event) => setTopic(event.target.value)}>
            <option value="">All topics</option>
            {topics.map((name) => <option key={name}>{name}</option>)}
          </select>
        </div>

        <nav className="exercise-list" aria-label="Exercises" ref={list}>
          {filtered.length === 0 ? <p className="no-results">No exercises match your filters.</p> : (
            <ul>
              {filtered.map((exercise) => (
                <li key={exercise.id}>
                  <button
                    type="button"
                    className="exercise-link"
                    aria-current={exercise.id === activeId ? "page" : undefined}
                    ref={exercise.id === activeId ? activeButton : null}
                    disabled={disabled}
                    onClick={() => onSelect(exercise)}
                  >
                    <span>{exercise.title}</span>
                    <span className="exercise-topic">{exercise.topic}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </nav>
      </div>
    </aside>
  );
}
