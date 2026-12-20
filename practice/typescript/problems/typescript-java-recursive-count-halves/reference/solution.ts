export class Solution {
  count(numbers: number[], target: number): number {
    function countRange(start: number, end: number): number {
      if (start === end) {
        return 0;
      }
      if (end - start === 1) {
        return numbers[start] === target ? 1 : 0;
      }
      const middle = start + Math.floor((end - start) / 2);
      return countRange(start, middle) + countRange(middle, end);
    }
    return countRange(0, numbers.length);
  }
}
