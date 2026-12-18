const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(4, new Solution().minEatingSpeed([3, 6, 7, 11], 8));
  expect(9, new Solution().minEatingSpeed([9, 2], 2));
});
