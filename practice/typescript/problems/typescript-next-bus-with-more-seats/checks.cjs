const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("including equal counts", () => {
  expect([2, 1, 3, 2, 1, 0], new Solution().nextLargerWait([3, 1, 4, 4, 2, 5]));
});

test("nothing larger later", () => {
  expect([0, 0, 0, 0], new Solution().nextLargerWait([5, 5, 3, 1]));
});

test("increasing counts", () => {
  expect([1, 1, 0], new Solution().nextLargerWait([1, 2, 3]));
});

test("no arrivals", () => {
  expect([], new Solution().nextLargerWait([]));
});
