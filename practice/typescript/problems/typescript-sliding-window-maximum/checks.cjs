const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect([4, 4, 3], new Solution().maxSlidingWindow([1, 4, 2, 3], 2));
  expect([-3, -5], new Solution().maxSlidingWindow([-3, -5], 1));
});
