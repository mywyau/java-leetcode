const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("indirect paths and zero-time road", () => {
  expect([2, 1, 0, 1, 3, -1],
      new Solution().deliveryTimes(6, [[2, 0, 4], [2, 1, 1], [1, 0, 1], [0, 3, 5], [1, 3, 0], [3, 4, 2]], 2));
});

test("parallel roads", () => {
  expect([0, 1, 3], new Solution().deliveryTimes(3, [[0, 1, 8], [0, 1, 1], [1, 2, 2]], 0));
});

test("roads are one way", () => {
  expect([-1, 0], new Solution().deliveryTimes(2, [[0, 1, 4]], 1));
});

test("just the start", () => {
  expect([0], new Solution().deliveryTimes(1, [], 0));
});
