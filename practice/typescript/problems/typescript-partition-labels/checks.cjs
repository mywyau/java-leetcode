const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect([3, 1, 2], new Solution().partitionLabels("abacdd"));
  expect([4], new Solution().partitionLabels("abba"));
});
