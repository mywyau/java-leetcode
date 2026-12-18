const { test } = require("node:test");
const { expect, tree } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(false, new Solution().isValidBst(tree(5, tree(2, null, tree(7)), tree(8))));
  expect(true, new Solution().isValidBst(tree(0, tree(-((2 ** 31))), tree(((2 ** 31) - 1)))));
});
