"use client";

import { useEffect, useRef, useState } from "react";
import { categoryForTopic, matchesTerms, searchTerms, topicCategories } from "../../lib/topics.js";

export default function ExerciseLibrary({ catalog, initialTopic, activeId, activeTopic, disabled, collapsed, onToggle, onSelect }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState(() => initialTopic ? "topic:" + initialTopic : "category:" + categoryForTopic(activeTopic));
  const list = useRef(null);
  const activeButton = useRef(null);
  const categoryIds = new Set(catalog.map(({ topic }) => categoryForTopic(topic)));
  const terms = searchTerms(search);
  const filtered = catalog.filter((exercise) =>
    (filter === "topic:" + exercise.topic || filter === "category:" + categoryForTopic(exercise.topic))
    && matchesTerms([exercise.title, exercise.id, exercise.topic, ...Object.values(exercise.variants)].join(" "), terms),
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
          <select id="topic" value={filter} onChange={(event) => setFilter(event.target.value)}>
            {initialTopic ? <option value={"topic:" + initialTopic}>{initialTopic}</option> : null}
            <optgroup label="Topic groups">
              {topicCategories.filter(({ id }) => categoryIds.has(id)).map(({ id, label }) => (
                <option key={id} value={"category:" + id}>{label}</option>
              ))}
            </optgroup>
          </select>
          <a className="library-topics-link" href="/topics">Browse topics <span aria-hidden="true">→</span></a>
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
