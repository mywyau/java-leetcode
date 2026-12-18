const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect([2, 3], new Solution().findRedundantConnection([[1, 2], [1, 3], [2, 3]]));
  expect([1, 4], new Solution().findRedundantConnection([[1, 2], [2, 3], [3, 4], [1, 4]]));
});
