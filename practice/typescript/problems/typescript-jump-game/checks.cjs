const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(true, new Solution().canJump([2, 0, 1, 0]));
  expect(false, new Solution().canJump([1, 0, 1]));
});
