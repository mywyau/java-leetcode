const { test } = require("node:test");
const { groups } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  groups([[-2, 0, 2], [-2, 1, 1]], new Solution().threeSum([-2, 0, 1, 1, 2]));
  groups([[0, 0, 0]], new Solution().threeSum([0, 0, 0, 0]));
});
