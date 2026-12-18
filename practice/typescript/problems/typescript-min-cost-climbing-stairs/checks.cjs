const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(3, new Solution().minCostClimbingStairs([1, 9, 1, 9, 1]));
  expect(2, new Solution().minCostClimbingStairs([8, 2]));
});
