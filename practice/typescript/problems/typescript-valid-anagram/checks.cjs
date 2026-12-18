const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(true, new Solution().isAnagram("dusty", "study"));
  expect(false, new Solution().isAnagram("abb", "aab"));
});
