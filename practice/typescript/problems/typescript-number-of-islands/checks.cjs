const { test } = require("node:test");
const { chars, expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(2, new Solution().numIslands(chars("110", "000", "011")));
  expect(2, new Solution().numIslands(chars("10", "01")));
});
