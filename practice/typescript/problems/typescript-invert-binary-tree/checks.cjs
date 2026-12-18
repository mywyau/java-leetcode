const { test } = require("node:test");
const { expect, tree, treeEq } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  treeEq(tree(3, tree(5), tree(1, null, tree(2))), new Solution().invertTree(tree(3, tree(1, tree(2), null), tree(5))));
  expect(null, new Solution().invertTree(null));
});
