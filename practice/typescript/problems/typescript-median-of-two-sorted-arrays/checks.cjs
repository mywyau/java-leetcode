const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(2.5, new Solution().findMedianSortedArrays([1, 4], [2, 3]));
  expect(7.0, new Solution().findMedianSortedArrays([], [7]));
});
