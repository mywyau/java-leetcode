const { test } = require("node:test");
const { tree, treeEq } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  treeEq(tree(4, tree(1), tree(8, tree(6), null)), new Solution().buildTree([4, 1, 8, 6], [1, 4, 6, 8]));
  treeEq(tree(0), new Solution().buildTree([0], [0]));
});
