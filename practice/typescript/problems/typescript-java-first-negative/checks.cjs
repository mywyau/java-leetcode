const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const solution = new Solution();
  expect(2, solution.firstNegative([8, 0, -5, -2]));
  expect(0, solution.firstNegative([-7]));
  expect(-1, solution.firstNegative([0, 5]));
  expect(-1, solution.firstNegative([]));
});
