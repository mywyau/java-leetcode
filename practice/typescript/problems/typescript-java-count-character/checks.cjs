const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const solution = new Solution();
  expect(3, solution.countCharacter("banana", "a"));
  expect(1, solution.countCharacter("Aa", "A"));
  expect(0, solution.countCharacter("desk", "z"));
  expect(0, solution.countCharacter("", "a"));
});
