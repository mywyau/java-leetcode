const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(3, new Solution().search([6, 8, 1, 3, 4], 3));
  expect(-1, new Solution().search([6, 8, 1, 3, 4], 2));
});
