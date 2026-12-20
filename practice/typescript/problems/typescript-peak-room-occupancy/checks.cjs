const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("departures and arrivals coincide", () => {
  expect(3, new Solution().peakOccupancy([[0, 4], [1, 3], [3, 6], [3, 5]]));
});

test("no overlap at a shared endpoint", () => {
  expect(1, new Solution().peakOccupancy([[2, 4], [-1, 2], [2, 2]]));
});

test("three identical visits", () => {
  expect(3, new Solution().peakOccupancy([[1, 2], [1, 2], [1, 2]]));
});

test("no visits", () => {
  expect(0, new Solution().peakOccupancy([]));
});

test("zero-length visits only", () => {
  expect(0, new Solution().peakOccupancy([[0, 0], [10, 10]]));
});
