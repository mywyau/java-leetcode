const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const solution = new Solution();
  expect(0, solution.sum([]));
  expect(-6, solution.sum([-6]));
  expect(9, solution.sum([4, -2, 7]));
  expect(0, solution.sum([2, -2, 0]));
  expect(4294967294, solution.sum([((2 ** 31) - 1), ((2 ** 31) - 1)]));
  const numbers = [4, -2, 7];
  solution.sum(numbers);
  expect([4, -2, 7], numbers);
});
