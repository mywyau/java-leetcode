const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("overlapping ranges", () => {
  expect([5, 2, 1, 1, -1], new Solution().applyUpdates(5, [[1, 3, 2], [2, 4, -1], [0, 0, 5]]));
});

test("whole range and cancellation", () => {
  expect([0, 0, 9], new Solution().applyUpdates(3, [[0, 2, 4], [0, 2, -4], [2, 2, 9]]));
});

test("no updates", () => {
  expect([0, 0, 0], new Solution().applyUpdates(3, []));
});

test("empty array", () => {
  expect([], new Solution().applyUpdates(0, []));
});
