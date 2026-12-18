const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(3, new Solution().rob([2, 3, 2]));
  expect(4, new Solution().rob([1, 2, 3, 1]));
  expect(7, new Solution().rob([7]));
});
