export class Solution {
  sum(numbers: number[]): number {
    function sumFrom(index: number): number {
      if (index === numbers.length) {
        return 0;
      }
      return numbers[index] + sumFrom(index + 1);
    }
    return sumFrom(0);
  }
}
