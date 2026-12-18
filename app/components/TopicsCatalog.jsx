"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { groupTopics, matchesTerms, searchTerms } from "../../lib/topics.js";

export default function TopicsCatalog({ catalog }) {
  const [search, setSearch] = useState("");
  const groups = useMemo(() => groupTopics(catalog), [catalog]);
  const terms = searchTerms(search);
  const searching = terms.length > 0;
  const matchingGroups = groups.map((group) => ({
    ...group,
    topics: group.topics.filter(({ name }) => matchesTerms(group.label + " " + name, terms)),
  })).filter((group) => group.topics.length > 0);
  const exercises = searching
    ? catalog.filter(({ title, variants }) => matchesTerms([title, ...Object.values(variants)].join(" "), terms))
    : [];

  return (
    <main className="practice-home topics-page">
      <header className="topics-header">
        <h1>Topics</h1>
        <label className="search-field">
          <span aria-hidden="true" className="search-icon" />
          <span className="sr-only">Search topics or exercises</span>
          <input
            type="search"
            placeholder="Search topics or exercises…"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
      </header>

      {matchingGroups.length === 0 && exercises.length === 0 ? (
        <p className="topics-empty" role="status">No topics or exercises match your search.</p>
      ) : null}

      {exercises.length > 0 ? (
        <section className="home-topics" aria-labelledby="matched-exercises">
          <h2 id="matched-exercises">Matching exercises</h2>
          <ul className="home-topic-grid">
            {exercises.map(({ id, title, topic, difficulty }) => (
              <li key={id}>
                <Link className="home-topic" href={{ pathname: "/exercises", query: { exercise: id, topic } }}>
                  <h3>{title}</h3>
                  <div className="home-topic-footer">
                    <span>{topic}</span>
                    {difficulty ? (
                      <span className="difficulty" data-difficulty={difficulty.toLowerCase()}>{difficulty}</span>
                    ) : null}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {matchingGroups.map((group) => (
        <section className="home-topics" key={group.id} aria-labelledby={"topics-" + group.id}>
          <h2 id={"topics-" + group.id}>{group.label}</h2>
          <ul className="home-topic-grid">
            {group.topics.map(({ name, count }) => (
              <li key={name}>
                <Link className="home-topic" href={{ pathname: "/exercises", query: { topic: name } }}>
                  <h3>{name}</h3>
                  <div className="home-topic-footer">
                    <span>{count + (count === 1 ? " exercise" : " exercises")}</span>
                    <span aria-hidden="true">→</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
