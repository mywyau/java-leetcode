const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect("abba", new Solution().longestPalindrome("cabbad"));
  expect("racecar", new Solution().longestPalindrome("racecarx"));
});
