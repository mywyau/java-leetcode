const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(1, new Solution().eraseOverlapIntervals([[1, 3], [2, 4], [3, 5]]));
  expect(0, new Solution().eraseOverlapIntervals([[1, 2], [2, 3]]));
});
