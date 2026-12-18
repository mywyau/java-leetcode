const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const solution = new Solution();
  expect([5, 0, 8], solution.rowTotals([[2, 3], [], [4, -1, 5]]));
  expect([], solution.rowTotals([]));
  expect([0], solution.rowTotals([[]]));
  expect([-3, 4], solution.rowTotals([[-3], [4]]));
});
