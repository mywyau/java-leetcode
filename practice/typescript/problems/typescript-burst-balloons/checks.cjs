const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(167, new Solution().maxCoins([3, 1, 5, 8]));
  expect(10, new Solution().maxCoins([1, 5]));
});
