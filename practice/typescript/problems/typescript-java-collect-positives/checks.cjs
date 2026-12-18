const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const solution = new Solution();
  expect([3, 3, 1], solution.positives([3, 0, -2, 3, 1]));
  expect([], solution.positives([-4, 0]));
  expect([], solution.positives([]));
});
