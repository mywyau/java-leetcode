const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("merges and redundant links", () => {
  expect([5, 4, 3, 3, 3, 2, 1],
      new Solution().componentsAfterLinks(6, [[0, 1], [2, 3], [1, 2], [3, 0], [4, 4], [4, 5], [0, 5]]));
});

test("self links", () => {
  expect([1, 1], new Solution().componentsAfterLinks(1, [[0, 0], [0, 0]]));
});

test("no links", () => {
  expect([], new Solution().componentsAfterLinks(3, []));
});

test("no buildings", () => {
  expect([], new Solution().componentsAfterLinks(0, []));
});
