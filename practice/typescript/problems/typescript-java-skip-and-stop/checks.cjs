const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const solution = new Solution();
  expect(["Jo", "Li"], solution.arrivingNames(["Jo", "serve", "Li", "close", "Sam"]));
  expect([], solution.arrivingNames(["close", "Sam"]));
  expect(["Li", "Li"], solution.arrivingNames(["serve", "Li", "Li", "serve"]));
  expect([], solution.arrivingNames([]));
});
