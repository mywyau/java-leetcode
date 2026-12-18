export const languageNames = { java: "Java", python: "Python", scala: "Scala", typescript: "TypeScript", go: "Go" };

export function selectLanguage({ variants }, preferred) {
  return typeof preferred === "string" && Object.hasOwn(variants, preferred) ? preferred : Object.keys(variants)[0];
}
