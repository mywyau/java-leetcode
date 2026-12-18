const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(24, new Solution().maxProduct([-2, 3, -4]));
  expect(0, new Solution().maxProduct([-2, 0, -1]));
});
