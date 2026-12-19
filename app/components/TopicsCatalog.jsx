"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { groupTopics, matchesTerms, scalaTopics, searchTerms } from "../../lib/topics.js";

const plannedDsaGroups = [
  { name: "Arrays and strings", topics: ["Sorting and quickselect", "Prefix sums and difference arrays", "Monotonic stacks and queues", "Sweep line", "String matching"] },
  { name: "Trees and graphs", topics: ["Disjoint-set union", "Topological sorting", "Shortest paths", "Minimum spanning trees", "Strongly connected components", "Binary lifting"] },
  { name: "Range queries", topics: ["Fenwick trees", "Segment trees", "Sparse tables"] },
  { name: "Advanced dynamic programming", topics: ["Interval dynamic programming", "Tree dynamic programming", "Bitmask dynamic programming", "Digit dynamic programming", "Dynamic programming on DAGs"] },
  { name: "Combinatorial search", topics: ["Meet in the middle", "Backtracking with pruning", "Bitsets and subset enumeration"] },
];

function topicCards(catalog) {
  return groupTopics(catalog).map((group) => {
    if (group.id !== "language-specific") return group;
    const scala = group.topics.filter(({ name }) => scalaTopics.has(name));
    if (scala.length === 0) return group;

    const card = {
      name: "Scala practice",
      count: scala.reduce((total, topic) => total + topic.count, 0),
      href: "/topics/scala",
      anchor: "topics-scala",
      keywords: scala.map(({ name }) => name),
    };
    return { ...group, topics: [card, ...group.topics.filter(({ name }) => !scalaTopics.has(name))] };
  });
}

export default function TopicsCatalog({ catalog }) {
  const [search, setSearch] = useState("");
  const groups = useMemo(() => topicCards(catalog), [catalog]);
  const terms = searchTerms(search);
  const searching = terms.length > 0;
  const matchingGroups = groups.map((group) => ({
    ...group,
    topics: group.topics.filter(({ name, keywords = [] }) =>
      [name, ...keywords].some((keyword) => matchesTerms([group.label, name, keyword].join(" "), terms)),
    ),
  })).filter((group) => group.topics.length > 0);
  const exercises = searching
    ? catalog.filter(({ title, variants }) => matchesTerms([title, ...Object.values(variants)].join(" "), terms))
    : [];
  const planned = plannedDsaGroups.map(({ name, topics }) => ({
    name,
    topics: topics.filter((topic) => matchesTerms(`Planned DSA topics ${name} ${topic}`, terms)),
  })).filter(({ topics }) => topics.length > 0);

  return (
    <main className="practice-home topics-page">
      <header className="topics-header">
        <h1>Practice</h1>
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

      {matchingGroups.length === 0 && exercises.length === 0 && planned.length === 0 ? (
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
            {group.topics.map(({ name, count, href, anchor }) => (
              <li key={name} id={anchor}>
                <Link className="home-topic" href={href ?? { pathname: "/exercises", query: { topic: name } }}>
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

      {planned.length > 0 ? (
        <section className="home-topics" aria-labelledby="planned-dsa-topics">
          <h2 id="planned-dsa-topics">Planned DSA topics</h2>
          {planned.map(({ name, topics }) => (
            <div className="topic-card-group" key={name}>
              <h3>{name}</h3>
              <ul className="home-topic-grid">
                {topics.map((topic) => <li className="home-topic" key={topic}><h4>{topic}</h4></li>)}
              </ul>
            </div>
          ))}
        </section>
      ) : null}
    </main>
  );
}
