const { test } = require("node:test");
const { expect, tree } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect([[3], [4, 2], [5]], new Solution().levelOrder(tree(3, tree(4, null, tree(5)), tree(2))));
  expect([], new Solution().levelOrder(null));
});
