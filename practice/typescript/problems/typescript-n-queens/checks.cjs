const { test } = require("node:test");
const { anyOrder } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  anyOrder([[".Q..", "...Q", "Q...", "..Q."], ["..Q.", "Q...", "...Q", ".Q.."]], new Solution().solveNQueens(4));
  anyOrder([], new Solution().solveNQueens(2));
});
