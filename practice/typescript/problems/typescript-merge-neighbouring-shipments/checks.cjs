const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("best split is in the middle", () => {
  expect(29, new Solution().minimumMergeCost([4, 3, 2, 6]));
});

test("equal weights", () => {
  expect(8, new Solution().minimumMergeCost([1, 1, 1, 1]));
});

test("cheap shipment between two heavy ones", () => {
  expect(32, new Solution().minimumMergeCost([10, 1, 10]));
});

test("two shipments", () => {
  expect(10, new Solution().minimumMergeCost([3, 7]));
});

test("one shipment", () => {
  expect(0, new Solution().minimumMergeCost([9]));
});

test("no shipments", () => {
  expect(0, new Solution().minimumMergeCost([]));
});
