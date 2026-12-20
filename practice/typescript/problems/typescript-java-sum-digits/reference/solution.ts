export class Solution {
  sumDigits(number: number): number {
    let total = 0;
    while (number > 0) {
      total += number % 10;
      number = Math.floor(number / 10);
    }
    return total;
  }
}
