const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(7, new Solution().maxSubArray([-3, 4, -2, 5, -9]));
  expect(-2, new Solution().maxSubArray([-5, -2, -8]));
});
