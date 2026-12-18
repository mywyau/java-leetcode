const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(true, new Solution().isMatch("aab", "c*a*b"));
  expect(false, new Solution().isMatch("ab", "a"));
  expect(true, new Solution().isMatch("abc", ".*"));
});
