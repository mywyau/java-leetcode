const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(4, new Solution().getSum(-3, 7));
  expect(-7, new Solution().getSum(-3, -4));
});
