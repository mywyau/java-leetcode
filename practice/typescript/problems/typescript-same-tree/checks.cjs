const { test } = require("node:test");
const { expect, tree } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(false, new Solution().isSameTree(tree(1, tree(2), null), tree(1, null, tree(2))));
  expect(true, new Solution().isSameTree(tree(3), tree(3)));
});
