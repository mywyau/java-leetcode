export function hasValidNesting(tokens: string[]): boolean {
  const opened: string[] = [];
  for (const token of tokens) {
    if (token.startsWith("</")) {
      if (opened.pop() !== token.slice(2, -1)) {
        return false;
      }
    } else {
      opened.push(token.slice(1, -1));
    }
  }
  return opened.length === 0;
}
