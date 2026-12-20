export class Solution {
  countHalvings(number: number): number {
    let halvings = 0;
    while (number > 1) {
      number = Math.floor(number / 2);
      halvings++;
    }
    return halvings;
  }
}
