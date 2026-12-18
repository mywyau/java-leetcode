const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect([2, 4], new Solution().twoSum([-4, 1, 3, 6], 7));
  expect([1, 2], new Solution().twoSum([3, 3], 6));
});
