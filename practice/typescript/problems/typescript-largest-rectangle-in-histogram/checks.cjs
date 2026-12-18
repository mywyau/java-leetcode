const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(6, new Solution().largestRectangleArea([2, 2, 2]));
  expect(5, new Solution().largestRectangleArea([2, 1, 5]));
});
