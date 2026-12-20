export class Solution {
  productExceptSelf(nums: number[]): number[] {
    const result = new Array<number>(nums.length);
    let prefix = 1;
    for (let index = 0; index < nums.length; index++) {
      result[index] = prefix;
      prefix *= nums[index];
    }
    let suffix = 1;
    for (let index = nums.length - 1; index >= 0; index--) {
      const product = result[index] * suffix;
      result[index] = product === 0 ? 0 : product;
      suffix *= nums[index];
    }
    return result;
  }
}
