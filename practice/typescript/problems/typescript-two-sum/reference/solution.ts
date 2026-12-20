export class Solution {
  twoSum(nums: number[], target: number): number[] {
    const indexByValue = new Map<number, number>();
    for (let index = 0; index < nums.length; index++) {
      const partner = indexByValue.get(target - nums[index]);
      if (partner !== undefined) {
        return [partner, index];
      }
      indexByValue.set(nums[index], index);
    }
    throw new Error("No pair adds up to the target");
  }
}
