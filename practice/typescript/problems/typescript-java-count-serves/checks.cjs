const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const solution = new Solution();
  expect(2, solution.countServes(["Jo", "serve", "serve", "Li"]));
  expect(0, solution.countServes([]));
  expect(0, solution.countServes(["Sam", "Jo"]));
  expect(1, solution.countServes(["serve"]));
});
