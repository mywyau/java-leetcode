export function firstRepeat(readings: number[]): number | null {
  const seen = new Set<number>();
  for (const value of readings) {
    if (seen.has(value)) {
      return value;
    }
    seen.add(value);
  }
  return null;
}
