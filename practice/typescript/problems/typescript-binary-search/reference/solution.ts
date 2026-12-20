export class Solution {
  search(nums: number[], target: number): number {
    let low = 0;
    let high = nums.length - 1;
    while (low <= high) {
      const middle = low + Math.floor((high - low) / 2);
      const value = nums[middle];
      if (value === target) {
        return middle;
      }
      if (value < target) {
        low = middle + 1;
      } else {
        high = middle - 1;
      }
    }
    return -1;
  }
}
