export class Solution {
  lengthOfLongestSubstring(s: string): number {
    const lastSeen = new Map<string, number>();
    let left = 0;
    let right = 0;
    let longest = 0;
    for (const character of s) {
      left = Math.max(left, (lastSeen.get(character) ?? -1) + 1);
      lastSeen.set(character, right);
      longest = Math.max(longest, right - left + 1);
      right++;
    }
    return longest;
  }
}
