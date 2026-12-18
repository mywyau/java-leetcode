const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const solution = new Solution();
  expect(["Sam", "Li", "Jo"], solution.reverseNames(["Jo", "Li", "Sam"]));
  expect([], solution.reverseNames([]));
  expect(["Jo"], solution.reverseNames(["Jo"]));
  expect(["Li", "Jo", "Jo"], solution.reverseNames(["Jo", "Jo", "Li"]));
});
