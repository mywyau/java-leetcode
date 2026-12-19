export const scalaTopicGroups = [
  {
    label: "Foundations and collections",
    topics: [
      "Scala Functional Programming",
      "Scala Collections",
      "Scala For-Comprehensions",
      "Scala Folds",
      "Scala Tail Recursion",
    ],
  },
  {
    label: "Data modelling and matching",
    topics: [
      "Scala ADTs",
      "Scala Case Classes",
      "Scala Traits",
      "Scala Pattern Matching",
      "Scala Partial Functions",
    ],
  },
  {
    label: "Composition and effects",
    topics: [
      "Scala Implicits and Context",
      "Scala Futures",
      "Scala Monad Transformers",
    ],
  },
];

export const scalaTopics = new Set(scalaTopicGroups.flatMap(({ topics }) => topics));

export const topicCategories = [
  { id: "fundamentals", label: "Programming fundamentals", topics: ["Syntax", "Classes", "Values and types", "Collections", "Loops", "Recursion", "Error Handling"] },
  { id: "language-specific", label: "Language-specific practice", topics: [...scalaTopics, "Go Concurrency"] },
  { id: "design", label: "Software design" },
  { id: "arrays-search", label: "Arrays and search", topics: ["Arrays & Hashing", "Two Pointers", "Sliding Window", "Binary Search"] },
  { id: "core-structures", label: "Core data structures", topics: ["Stack", "Linked List", "Heap / Priority Queue"] },
  { id: "trees-graphs", label: "Trees and graphs", topics: ["Trees", "Tries", "Graphs", "Advanced Graphs"] },
  { id: "algorithms", label: "Algorithm techniques", topics: ["Backtracking", "1-D Dynamic Programming", "2-D Dynamic Programming", "Greedy", "Intervals"] },
  { id: "math-bits", label: "Math and bit manipulation", topics: ["Math & Geometry", "Bit Manipulation"] },
  { id: "additional", label: "Additional exercises" },
];

export function categoryForTopic(topic) {
  if (topic === "SOLID") return "design";
  return topicCategories.find((category) => category.topics?.includes(topic))?.id ?? "additional";
}

const legacyTopics = new Map([
  ["Java Syntax", "Syntax"], ["Python Basics", "Syntax"], ["Java Classes", "Classes"],
  ["Java Primitives", "Values and types"], ["Java Data Structures", "Collections"],
  ["Python Collections", "Collections"], ["Java Loops", "Loops"], ["Java Recursion", "Recursion"],
]);

export function normalizeTopic(topic) {
  return legacyTopics.get(topic) ?? topic;
}

export function groupTopics(catalog) {
  const counts = new Map();
  for (const { topic } of catalog) {
    counts.set(topic, (counts.get(topic) ?? 0) + 1);
  }

  const groups = topicCategories.map((category) => ({ ...category, topics: [] }));
  const byCategory = new Map(groups.map((group) => [group.id, group]));
  for (const [name, count] of counts) {
    byCategory.get(categoryForTopic(name)).topics.push({ name, count });
  }

  return groups.filter((group) => group.topics.length > 0);
}

function normalize(text) {
  return text.toLowerCase().replace(/[-_]/g, " ");
}

export function searchTerms(query) {
  return normalize(query).trim().split(/\s+/).filter(Boolean);
}

export function matchesTerms(text, terms) {
  const value = normalize(text);
  return terms.every((term) => value.includes(term));
}
