const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(4, new Solution().characterReplacement("BAAAB", 1));
  expect(2, new Solution().characterReplacement("ABBA", 0));
});
