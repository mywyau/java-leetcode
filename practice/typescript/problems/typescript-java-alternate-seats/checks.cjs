const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const solution = new Solution();
  expect(12, solution.sumAlternateSeats([3, 9, 4, 8, 5]));
  expect(0, solution.sumAlternateSeats([]));
  expect(-4, solution.sumAlternateSeats([-4]));
  expect(1, solution.sumAlternateSeats([3, 100, -2, 90]));
});
