export class Solution {
  subsets(nums: number[]): number[][] {
    const result: number[][] = [];
    const path: number[] = [];

    function collect(start: number): void {
      result.push([...path]);
      for (let index = start; index < nums.length; index++) {
        path.push(nums[index]);
        collect(index + 1);
        path.pop();
      }
    }

    collect(0);
    return result;
  }
}
