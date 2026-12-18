const { test } = require("node:test");
const { groups } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  groups([[1, 1, 2], [1, 3]], new Solution().combinationSum2([1, 1, 2, 3], 4));
  groups([], new Solution().combinationSum2([2], 4));
});
