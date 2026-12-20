export function parsePort(text: string, fallback: number): number {
  const digits = text.replace(/^[ \t\r\n\v\f]+|[ \t\r\n\v\f]+$/g, "");
  if (/[^0-9]/.test(digits)) {
    return fallback;
  }
  const port = Number(digits);
  return port >= 1 && port <= 65535 ? port : fallback;
}
