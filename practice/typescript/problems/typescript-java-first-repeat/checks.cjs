const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const solution = new Solution();
  expect("blue", solution.firstRepeat(["red", "blue", "blue", "red"]));
  expect("a", solution.firstRepeat(["a", "A", "a"]));
  expect("", solution.firstRepeat(["red", "green"]));
  expect("", solution.firstRepeat([]));
});
