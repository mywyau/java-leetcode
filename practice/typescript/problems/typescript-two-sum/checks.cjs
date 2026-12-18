const { test } = require("node:test");
const assert = require("node:assert/strict");
const { Solution } = require("./solution.js");

test("returns two distinct indices", () => {
  for (const [nums, target] of [[[3, 2, 4], 6], [[3, 3], 6], [[-5, 7, 0, 2], -3], [[0, 4, 0], 0]]) {
    const indices = new Solution().twoSum(nums.slice(), target);
    assert.deepEqual(indices.length, 2);
    [first, second] = indices;
    assert.notEqual(first, second);
    assert.ok(0 <= first && first < nums.length && 0 <= second && second < nums.length);
    assert.deepEqual((nums[first] + nums[second]), target);
  }
});
