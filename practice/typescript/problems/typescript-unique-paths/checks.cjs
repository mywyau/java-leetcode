const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(6, new Solution().uniquePaths(3, 3));
  expect(1, new Solution().uniquePaths(1, 7));
});
