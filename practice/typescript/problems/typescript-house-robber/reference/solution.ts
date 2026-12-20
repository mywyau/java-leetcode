export class Solution {
  rob(nums: number[]): number {
    let twoBack = 0;
    let oneBack = 0;
    for (const amount of nums) {
      const best = Math.max(oneBack, twoBack + amount);
      twoBack = oneBack;
      oneBack = best;
    }
    return oneBack;
  }
}
