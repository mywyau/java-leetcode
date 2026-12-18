const { test } = require("node:test");
const { expect, tree } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(3, new Solution().maxDepth(tree(1, null, tree(2, tree(3), null))));
  expect(0, new Solution().maxDepth(null));
});
