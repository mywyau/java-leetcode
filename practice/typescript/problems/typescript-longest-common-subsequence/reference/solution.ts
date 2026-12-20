export class Solution {
  longestCommonSubsequence(text1: string, text2: string): number {
    const best = Array.from({ length: text1.length + 1 }, () =>
      new Array<number>(text2.length + 1).fill(0),
    );
    for (let left = 1; left <= text1.length; left++) {
      for (let right = 1; right <= text2.length; right++) {
        if (text1[left - 1] === text2[right - 1]) {
          best[left][right] = 1 + best[left - 1][right - 1];
        } else {
          best[left][right] = Math.max(best[left - 1][right], best[left][right - 1]);
        }
      }
    }
    return best[text1.length][text2.length];
  }
}
