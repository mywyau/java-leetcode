export class Solution {
  frequencies(text: string): Map<string, number> {
    const counts = new Map<string, number>();
    for (const character of text) {
      counts.set(character, (counts.get(character) ?? 0) + 1);
    }
    return counts;
  }
}
