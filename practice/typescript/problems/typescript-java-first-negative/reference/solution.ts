export class Solution {
  firstNegative(values: number[]): number {
    return values.findIndex(value => value < 0);
  }
}
