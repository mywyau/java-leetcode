const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect([12, 8, 6], new Solution().productExceptSelf([2, 3, 4]));
  expect([0, -6, 0], new Solution().productExceptSelf([-2, 0, 3]));
});
