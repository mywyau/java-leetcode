const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  let board = [[1, 0, 3], [4, 5, 6]];
  new Solution().setZeroes(board);
  expect([[0, 0, 0], [4, 0, 6]], board);
  board = [[0]];
  new Solution().setZeroes(board);
  expect([[0]], board);
});
