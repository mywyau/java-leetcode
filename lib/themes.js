export const themeCookie = "java-practice-theme";

export const themes = [
  { id: "paper", label: "Paper" },
  { id: "lavender", label: "Lavender" },
  { id: "rose", label: "Rose" },
  { id: "ink", label: "Ink" },
  { id: "catppuccin", label: "Catppuccin Mocha" },
  { id: "monochrome", label: "Monochrome" },
];

const previousThemeIds = new Map([
  ["ocean", "lavender"],
  ["sand", "rose"],
  ["midnight", "ink"],
]);

export function getTheme(value) {
  const selected = previousThemeIds.get(value) ?? value;
  return themes.find((theme) => theme.id === selected)?.id ?? themes[0].id;
}
