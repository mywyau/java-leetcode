const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(true, new Solution().canPartition([1, 5, 11, 5]));
  expect(false, new Solution().canPartition([2, 2, 3, 5]));
});
