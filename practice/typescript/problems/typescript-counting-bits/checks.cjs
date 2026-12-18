const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect([0, 1, 1, 2, 1, 2], new Solution().countBits(5));
  expect([0], new Solution().countBits(0));
});
