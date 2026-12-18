const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(3, new Solution().lengthOfLongestSubstring("dvdf"));
  expect(2, new Solution().lengthOfLongestSubstring("abba"));
  expect(0, new Solution().lengthOfLongestSubstring(""));
});
