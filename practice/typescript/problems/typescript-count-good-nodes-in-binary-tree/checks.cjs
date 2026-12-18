const { test } = require("node:test");
const { expect, tree } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(3, new Solution().goodNodes(tree(3, tree(2, tree(3), null), tree(4))));
  expect(1, new Solution().goodNodes(tree(-2)));
});
