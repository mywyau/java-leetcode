const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(3, new Solution().minDistance("kitten", "sitting"));
  expect(3, new Solution().minDistance("", "abc"));
});
