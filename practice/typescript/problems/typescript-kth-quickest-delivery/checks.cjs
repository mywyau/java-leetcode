const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("duplicates count separately", () => {
  expect(5, new Solution().kthFastest([8, 3, 5, 3, 9], 3));
});

test("tied fastest times", () => {
  expect(0, new Solution().kthFastest([4, 0, 7, 0], 2));
});

test("last rank", () => {
  expect(9, new Solution().kthFastest([3, 2, 1, 9], 4));
});

test("one time", () => {
  expect(6, new Solution().kthFastest([6], 1));
});

test("all times equal", () => {
  expect(4, new Solution().kthFastest([4, 4, 4, 4], 3));
});
