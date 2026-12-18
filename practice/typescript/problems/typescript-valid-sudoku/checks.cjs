const { test } = require("node:test");
const { chars, expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const board = chars("1........", ".........", ".........", ".........", "....1....", ".........", ".........", ".........", ".........");
  expect(true, new Solution().isValidSudoku(board));
  board[1][1] = "1";
  expect(false, new Solution().isValidSudoku(board));
});
