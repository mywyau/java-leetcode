const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("six choices across both pairs", () => {
  expect(6, new Solution().countMatchingWeights([1, 2], [0, -1], [-2, -1], [0, 1], 0));
});

test("duplicate positions count separately", () => {
  expect(2, new Solution().countMatchingWeights([1], [2], [-2, -1], [0, 0], 1));
});

test("four sets of duplicates", () => {
  expect(16, new Solution().countMatchingWeights([0, 0], [0, 0], [0, 0], [0, 0], 0));
});

test("no matching combination", () => {
  expect(0, new Solution().countMatchingWeights([1], [2], [3], [4], 0));
});

test("empty depot", () => {
  expect(0, new Solution().countMatchingWeights([1], [], [3], [4], 8));
});
