const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect([1, 3, -1], new Solution().minInterval([[1, 5], [3, 3], [4, 6]], [3, 6, 8]));
  expect([-1], new Solution().minInterval([[2, 2]], [1]));
});
