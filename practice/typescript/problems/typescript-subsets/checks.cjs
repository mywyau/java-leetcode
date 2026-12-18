const { test } = require("node:test");
const { groups } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  groups([[], [1], [3], [1, 3]], new Solution().subsets([1, 3]));
  groups([[], [0]], new Solution().subsets([0]));
});
