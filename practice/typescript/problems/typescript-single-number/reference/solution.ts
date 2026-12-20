export class Solution {
  singleNumber(nums: number[]): number {
    return nums.reduce((single, value) => single ^ value, 0);
  }
}
