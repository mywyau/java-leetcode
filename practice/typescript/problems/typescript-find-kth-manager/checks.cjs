const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("root in middle and beyond the chain", () => {
  expect([3, 1, 0, 2, -1, 2, -1, 0],
      new Solution().kthManagers([2, 0, -1, 1, 2, 1], [[3, 0], [3, 1], [3, 2], [3, 3], [3, 4], [4, 1], [2, 1000000000], [5, 2]]));
});

test("a jump using multiple powers of two", () => {
  expect([2, 0, -1], new Solution().kthManagers([-1, 0, 1, 2, 3, 4, 5, 6], [[7, 5], [7, 7], [7, 8]]));
});

test("one employee", () => {
  expect([0, -1], new Solution().kthManagers([-1], [[0, 0], [0, 1]]));
});

test("no requests", () => {
  expect([], new Solution().kthManagers([-1], []));
});
