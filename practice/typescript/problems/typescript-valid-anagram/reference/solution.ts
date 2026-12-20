export class Solution {
  isAnagram(s: string, t: string): boolean {
    if (s.length !== t.length) {
      return false;
    }
    const balance = new Array<number>(26).fill(0);
    const firstLetter = "a".charCodeAt(0);
    for (let index = 0; index < s.length; index++) {
      balance[s.charCodeAt(index) - firstLetter]++;
      balance[t.charCodeAt(index) - firstLetter]--;
    }
    return balance.every(count => count === 0);
  }
}
