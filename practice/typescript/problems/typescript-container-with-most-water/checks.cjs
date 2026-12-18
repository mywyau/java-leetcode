const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(12, new Solution().maxArea([4, 1, 2, 4]));
  expect(2, new Solution().maxArea([2, 8]));
});
