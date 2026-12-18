const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const solution = new Solution();
  expect("review", solution.band(0));
  expect("review", solution.band(49));
  expect("retry", solution.band(50));
  expect("retry", solution.band(69));
  expect("pass", solution.band(70));
  expect("pass", solution.band(100));
});
