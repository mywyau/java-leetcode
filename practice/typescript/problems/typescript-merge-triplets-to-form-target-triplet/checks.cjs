const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(true, new Solution().mergeTriplets([[2, 1, 3], [1, 4, 2]], [2, 4, 3]));
  expect(false, new Solution().mergeTriplets([[3, 4, 3], [2, 1, 2]], [2, 4, 3]));
});
