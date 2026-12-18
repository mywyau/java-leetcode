const { test } = require("node:test");
const { groups } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  groups([[2, 2, 3], [7]], new Solution().combinationSum([2, 3, 7], 7));
  groups([], new Solution().combinationSum([3, 5], 2));
});
