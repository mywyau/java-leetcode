const { test } = require("node:test");
const { expect, tree } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const root = tree(5, tree(2, tree(1), tree(4)), tree(8));
  expect(true, root.left === new Solution().lowestCommonAncestor(root, root.left, root.left.right));
  expect(true, root === new Solution().lowestCommonAncestor(root, root.left.left, root.right));
});
