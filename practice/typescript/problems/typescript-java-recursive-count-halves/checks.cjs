const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const solution = new Solution();
  expect(0, solution.count([], 2));
  expect(1, solution.count([2], 2));
  expect(0, solution.count([7], 2));
  expect(3, solution.count([2, 7, 2, 2, 4], 2));
  expect(4, solution.count([0, 0, 0, 0], 0));
  expect(1, solution.count([12, 1, -2, 4, 8, 3], -2));
  const numbers = [7, 3, 5];
  solution.count(numbers, 3);
  expect([7, 3, 5], numbers);
});
