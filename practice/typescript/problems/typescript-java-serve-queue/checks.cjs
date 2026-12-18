const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const solution = new Solution();
  expect(["Jo", "Li"], solution.serve(["Jo", "Li", "serve", "Sam", "serve"]));
  expect(["Jo", "Jo"], solution.serve(["serve", "Jo", "Jo", "serve", "serve", "serve"]));
  expect([], solution.serve(["Li"]));
  expect([], solution.serve([]));
});
