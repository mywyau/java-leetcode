const exerciseFiles = ["./practice/*/*.tsv", "./practice/*/problems/**/*.{cjs,go,java,py,scala,ts,txt}"];

export default {
  agentRules: false,
  outputFileTracingIncludes: {
    "/": exerciseFiles,
    "/exercises": exerciseFiles,
    "/topics": exerciseFiles,
    "/topics/scala": exerciseFiles,
    "/api/exercises/\\[id\\]": exerciseFiles,
    "/api/exercises/\\[id\\]/checks": exerciseFiles,
    "/api/exercises/\\[id\\]/solution": exerciseFiles,
  },
};
