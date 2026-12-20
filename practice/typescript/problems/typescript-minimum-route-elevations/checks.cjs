const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("mixed sizes and repeated minima", () => {
  expect([-9, -2, -9, -3, -9, -9],
      new Solution().rangeMinimums([-2, 5, -9, -9, 0, -3], [[0, 5], [0, 1], [1, 4], [4, 5], [2, 2], [3, 5]]));
});

test("windows with different endpoints", () => {
  expect([-2, 3, -2], new Solution().rangeMinimums([5, -2, 7, 3], [[0, 2], [2, 3], [1, 1]]));
});

test("last element is the minimum", () => {
  expect([-5, -5], new Solution().rangeMinimums([4, 3, 2, 1, -5], [[1, 4], [0, 4]]));
});

test("no queries", () => {
  expect([], new Solution().rangeMinimums([], []));
});
