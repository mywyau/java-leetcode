const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect([1, 2, 3, 6, 5, 4], new Solution().spiralOrder([[1, 2, 3], [4, 5, 6]]));
  expect([1, 2], new Solution().spiralOrder([[1], [2]]));
});
