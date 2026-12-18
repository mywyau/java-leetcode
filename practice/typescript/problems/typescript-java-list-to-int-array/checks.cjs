const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const solution = new Solution();
  expect([], solution.toArray([]));
  expect([0], solution.toArray([0]));
  expect([4, -2, 4], solution.toArray([4, -2, 4]));
  const numbers = [-((2 ** 31)), 8, ((2 ** 31) - 1)];
  const result = solution.toArray(numbers);
  expect([-((2 ** 31)), 8, ((2 ** 31) - 1)], result);
  result[1] = 0;
  expect([-((2 ** 31)), 8, ((2 ** 31) - 1)], numbers);
});
