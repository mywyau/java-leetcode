const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect([1, 0, 0], new Solution().plusOne([9, 9]));
  expect([4, 3], new Solution().plusOne([4, 2]));
});
