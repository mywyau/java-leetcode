const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(true, new Solution().checkInclusion("aab", "xxabax"));
  expect(false, new Solution().checkInclusion("aab", "abxxa"));
});
