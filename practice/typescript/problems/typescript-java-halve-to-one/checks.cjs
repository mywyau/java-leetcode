const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const solution = new Solution();
  expect(3, solution.countHalvings(9));
  expect(0, solution.countHalvings(1));
  expect(1, solution.countHalvings(2));
  expect(4, solution.countHalvings(16));
  expect(1, solution.countHalvings(3));
});
