const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(7, new Solution().findKthLargest([9, 7, 7, 2], 3));
  expect(-4, new Solution().findKthLargest([-4, -2], 2));
});
