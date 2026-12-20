const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("updates can lower earlier peaks", () => {
  expect([-2, 7, -1, 9, 9],
      new Solution().rangePeaks([-4, -2, -9, 7, -1], [[1, 0, 2], [1, 1, 4], [0, 3, -10], [1, 1, 4], [0, 0, 9], [1, 0, 0], [1, 0, 4]]));
});

test("same position replaces previous value", () => {
  expect([5, -3], new Solution().rangePeaks([5], [[1, 0, 0], [0, 0, -1], [0, 0, -3], [1, 0, 0]]));
});

test("lowest allowed reading", () => {
  expect([-1000000, -1000000], new Solution().rangePeaks([-1000000, -1000000], [[1, 0, 1], [1, 1, 1]]));
});

test("no queries", () => {
  expect([], new Solution().rangePeaks([], []));
});
