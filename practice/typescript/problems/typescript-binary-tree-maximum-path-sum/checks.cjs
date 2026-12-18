const { test } = require("node:test");
const { expect, tree } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(9, new Solution().maxPathSum(tree(-8, tree(3, tree(2), tree(4)), tree(1))));
  expect(-3, new Solution().maxPathSum(tree(-3)));
});
