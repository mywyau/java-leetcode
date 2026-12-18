const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const solution = new Solution();
  expect(1, solution.factorial(0));
  expect(1, solution.factorial(1));
  expect(24, solution.factorial(4));
  expect(3628800, solution.factorial(10));
  expect(2432902008176640000, solution.factorial(20));
});
