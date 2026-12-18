const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const solution = new Solution();
  expect(4, solution.countDigits(4027));
  expect(1, solution.countDigits(0));
  expect(1, solution.countDigits(9));
  expect(2, solution.countDigits(10));
  expect(3, solution.countDigits(100));
  expect(10, solution.countDigits(((2 ** 31) - 1)));
});
