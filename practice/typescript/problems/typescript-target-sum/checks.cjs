const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(5, new Solution().findTargetSumWays([1, 1, 1, 1, 1], 3));
  expect(4, new Solution().findTargetSumWays([0, 0, 2], 2));
});
