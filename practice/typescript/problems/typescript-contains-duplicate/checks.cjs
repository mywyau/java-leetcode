const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(true, new Solution().containsDuplicate([8, -1, 8]));
  expect(false, new Solution().containsDuplicate([2, 7, 3]));
});
