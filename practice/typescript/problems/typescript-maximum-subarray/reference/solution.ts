export class Solution {
  maxSubArray(nums: number[]): number {
    let bestEndingHere = nums[0];
    let bestOverall = nums[0];
    for (let index = 1; index < nums.length; index++) {
      const value = nums[index];
      bestEndingHere = Math.max(value, bestEndingHere + value);
      bestOverall = Math.max(bestOverall, bestEndingHere);
    }
    return bestOverall;
  }
}
