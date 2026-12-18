const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const solution = new Solution();
  expect(true, solution.sameWord("map", "map"));
  expect(false, solution.sameWord("map", "Map"));
  expect(false, solution.sameWord("map", "map "));
  expect(true, solution.sameWord("", ""));
});
