const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { DetectSquares } = require("./solution.js");

test("examples and edge cases", () => {
  const points = new DetectSquares();
  points.add([0, 1]);
  points.add([1, 0]);
  points.add([1, 1]);
  expect(1, points.count([0, 0]));
  points.add([1, 0]);
  expect(2, points.count([0, 0]));
  expect(0, points.count([3, 3]));
});
