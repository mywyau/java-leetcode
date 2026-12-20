export class Solution {
  countDigits(number: number): number {
    let digits = 0;
    do {
      number = Math.floor(number / 10);
      digits++;
    } while (number > 0);
    return digits;
  }
}
