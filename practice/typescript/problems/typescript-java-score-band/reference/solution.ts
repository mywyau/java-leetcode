export class Solution {
  band(score: number): string {
    if (score >= 70) {
      return "pass";
    }
    if (score >= 50) {
      return "retry";
    }
    return "review";
  }
}
