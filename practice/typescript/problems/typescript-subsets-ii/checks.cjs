const { test } = require("node:test");
const { groups } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  groups([[], [2], [2, 2]], new Solution().subsetsWithDup([2, 2]));
  groups([[], [0]], new Solution().subsetsWithDup([0]));
});
