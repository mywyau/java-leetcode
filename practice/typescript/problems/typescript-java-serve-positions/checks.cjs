const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const solution = new Solution();
  expect([1, 2], solution.servePositions(["Jo", "serve", "serve", "Li"]));
  expect([0, 2], solution.servePositions(["serve", "Jo", "serve"]));
  expect([], solution.servePositions([]));
  expect([], solution.servePositions(["Jo"]));
});
