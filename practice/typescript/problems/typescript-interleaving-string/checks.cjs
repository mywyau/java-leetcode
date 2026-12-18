const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(true, new Solution().isInterleave("ab", "cd", "acbd"));
  expect(false, new Solution().isInterleave("ab", "cd", "adbc"));
  expect(true, new Solution().isInterleave("", "", ""));
});
