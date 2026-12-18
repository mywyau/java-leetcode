const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(1, new Solution().findMin([5, 6, 1, 2, 3]));
  expect(2, new Solution().findMin([2, 4, 8]));
});
