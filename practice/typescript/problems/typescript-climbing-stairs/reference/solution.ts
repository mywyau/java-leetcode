export class Solution {
  climbStairs(n: number): number {
    let previous = 1;
    let current = 1;
    for (let steps = 2; steps <= n; steps++) {
      const next = previous + current;
      previous = current;
      current = next;
    }
    return current;
  }
}
