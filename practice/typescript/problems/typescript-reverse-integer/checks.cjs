const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(-21, new Solution().reverse(-120));
  expect(0, new Solution().reverse(1534236469));
  expect(0, new Solution().reverse(0));
});
