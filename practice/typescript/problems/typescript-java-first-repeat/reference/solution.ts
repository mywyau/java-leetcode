export class Solution {
  firstRepeat(words: string[]): string {
    const seen = new Set<string>();
    for (const word of words) {
      if (seen.has(word)) {
        return word;
      }
      seen.add(word);
    }
    return "";
  }
}
