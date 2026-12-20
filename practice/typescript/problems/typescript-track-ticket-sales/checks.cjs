const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("interleaved updates and queries", () => {
  expect([11, 4, 0, 14],
      new Solution().trackSales(5, [[0, 0, 4], [0, 3, 7], [1, 0, 3], [0, 3, -3], [1, 3, 4], [1, 1, 2], [0, 4, 10], [1, 1, 4]]));
});

test("one day changes twice", () => {
  expect([0, -6, 3], new Solution().trackSales(1, [[1, 0, 0], [0, 0, -6], [1, 0, 0], [0, 0, 9], [1, 0, 0]]));
});

test("only updates", () => {
  expect([], new Solution().trackSales(2, [[0, 1, 10]]));
});

test("empty schedule", () => {
  expect([], new Solution().trackSales(0, []));
});
