const { test } = require("node:test");
const { chars, expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(true, new Solution().exist(chars("ab", "dc"), "abcd"));
  expect(false, new Solution().exist(chars("ab", "dc"), "aba"));
});
