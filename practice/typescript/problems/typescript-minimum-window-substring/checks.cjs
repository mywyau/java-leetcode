const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect("aba", new Solution().minWindow("xxabac", "aab"));
  expect("", new Solution().minWindow("a", "aa"));
});
