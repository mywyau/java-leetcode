const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const solution = new Solution();
  expect([-1, -1, 3], solution.smallest([5, -1, 3, -1], 3));
  expect([1, 4], solution.smallest([4, 1], 5));
  expect([], solution.smallest([1, 2], 0));
  expect([], solution.smallest([], 2));
});
