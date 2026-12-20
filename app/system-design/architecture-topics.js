export const architectureGroups = [
  {
    id: "code-architecture",
    title: "Code architecture",
    description: "Organise code and define responsibilities inside an application.",
    topics: [
      { title: "Layered architecture", description: "Separate presentation, business logic, and data access.", slug: "layered-architecture" },
      { title: "Modular monoliths", description: "Organise one deployable application around clear module boundaries.", slug: "modular-monolith" },
      { title: "Hexagonal architecture", description: "Use ports and adapters to connect business logic to external systems.", slug: "hexagonal-architecture" },
      { title: "CQRS", description: "Separate read and write models where their requirements differ.", slug: "cqrs" },
      { title: "Event sourcing", description: "Rebuild application state from a sequence of recorded events.", slug: "event-sourcing" },
    ],
  },
  {
    id: "system-architecture",
    title: "System architecture",
    description: "Plan how parts of a system deploy, communicate, and handle failures.",
    topics: [
      { title: "Microservices", description: "Design service boundaries and weigh the cost of independent deployment.", slug: "microservices" },
      { title: "API boundaries", description: "Define contracts and plan how clients and services evolve together.", slug: "api-boundaries" },
      { title: "Event-driven architecture", description: "Connect components through events and reason about delivery and ordering.", slug: "event-driven-architecture" },
      { title: "Data ownership and consistency", description: "Decide where data lives and when updates become visible.", slug: "data-ownership-and-consistency" },
      { title: "CAP theorem", description: "Explore the trade-off between consistency and availability when replicas lose contact.", slug: "cap-theorem" },
      { title: "Resilience and fault tolerance", description: "Design for timeouts, partial failures, and recovery.", slug: "resilience-and-fault-tolerance" },
      { title: "Observability", description: "Use logs, metrics, and traces to understand system behaviour.", slug: "observability" },
      { title: "Architecture decision records", description: "Document a decision, the alternatives, and its consequences.", slug: "architecture-decision-records" },
    ],
  },
];
