const { test } = require("node:test");
const { expect, tree } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const root = tree(5, tree(2, null, tree(3)), tree(7));
  expect(3, new Solution().kthSmallest(root, 2));
  expect(5, new Solution().kthSmallest(root, 3));
});
