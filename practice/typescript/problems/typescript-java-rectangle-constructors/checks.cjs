const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Rectangle } = require("./solution.js");

test("examples and edge cases", () => {
  const wide = new Rectangle(3, 4);
  const square = new Rectangle(5);
  expect(12, wide.area());
  expect(25, square.area());
  expect(1, new Rectangle(1).area());
  expect(7, new Rectangle(7, 1).area());
  expect(12, wide.area());
});
