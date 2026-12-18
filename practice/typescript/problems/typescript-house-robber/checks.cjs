const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(12, new Solution().rob([2, 7, 9, 3, 1]));
  expect(8, new Solution().rob([8]));
});
