const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(6, new Solution().maxProfit([8, 2, 4, 1, 7]));
  expect(0, new Solution().maxProfit([4, 3, 1]));
});
