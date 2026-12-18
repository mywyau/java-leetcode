const { test } = require("node:test");
const { expect, tree } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(3, new Solution().diameterOfBinaryTree(tree(1, tree(2, tree(3), null), tree(4))));
  expect(0, new Solution().diameterOfBinaryTree(tree(1)));
});
