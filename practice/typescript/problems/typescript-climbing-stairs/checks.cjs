const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(5, new Solution().climbStairs(4));
  expect(1, new Solution().climbStairs(1));
});
