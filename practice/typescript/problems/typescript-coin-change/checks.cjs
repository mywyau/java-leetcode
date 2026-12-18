const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(2, new Solution().coinChange([1, 3, 4], 6));
  expect(-1, new Solution().coinChange([2], 3));
  expect(0, new Solution().coinChange([5], 0));
});
