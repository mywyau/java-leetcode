const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("best solution balances different branches", () => {
  expect(15, new Solution().maximumCoverageScore([4, 6, 5, 7, 3], [[0, 1], [0, 2], [1, 3], [1, 4]]));
});

test("path beats the highest individual score", () => {
  expect(9, new Solution().maximumCoverageScore([4, 6, 5], [[0, 1], [1, 2]]));
});

test("one large central score", () => {
  expect(20, new Solution().maximumCoverageScore([20, 3, 5, 7], [[0, 1], [0, 2], [0, 3]]));
});

test("choose none with negative scores", () => {
  expect(0, new Solution().maximumCoverageScore([-4, -2], [[0, 1]]));
});

test("no buildings", () => {
  expect(0, new Solution().maximumCoverageScore([], []));
});
