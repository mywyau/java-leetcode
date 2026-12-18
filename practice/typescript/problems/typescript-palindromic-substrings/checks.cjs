const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(6, new Solution().countSubstrings("aaa"));
  expect(3, new Solution().countSubstrings("abc"));
});
