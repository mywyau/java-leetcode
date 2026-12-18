const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(3, new Solution().maxProfit([1, 2, 3, 0, 2]));
  expect(0, new Solution().maxProfit([5, 4, 3]));
});
