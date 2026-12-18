const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const solution = new Solution();
  expect(13, solution.sumDigits(4027));
  expect(0, solution.sumDigits(0));
  expect(9, solution.sumDigits(9));
  expect(46, solution.sumDigits(((2 ** 31) - 1)));
});
