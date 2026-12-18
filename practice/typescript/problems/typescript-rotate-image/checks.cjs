const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const board = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
  new Solution().rotate(board);
  expect([[7, 4, 1], [8, 5, 2], [9, 6, 3]], board);
  const one = [[7]];
  new Solution().rotate(one);
  expect([[7]], one);
});
