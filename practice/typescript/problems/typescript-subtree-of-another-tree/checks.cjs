const { test } = require("node:test");
const { expect, tree } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(true, new Solution().isSubtree(tree(2, tree(4), tree(5)), tree(4)));
  expect(false, new Solution().isSubtree(tree(2, tree(4, tree(1), null), null), tree(4)));
});
