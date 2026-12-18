const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const solution = new Solution();
  expect("ac", solution.applyEdits(["a", "b", "undo", "c"]));
  expect("a", solution.applyEdits(["undo", "a", "a", "undo"]));
  expect("", solution.applyEdits(["x", "undo", "undo"]));
  expect("", solution.applyEdits([]));
});
