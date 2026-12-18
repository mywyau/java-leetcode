const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(3, new Solution().numDistinct("aaa", "aa"));
  expect(0, new Solution().numDistinct("ab", "ba"));
});
