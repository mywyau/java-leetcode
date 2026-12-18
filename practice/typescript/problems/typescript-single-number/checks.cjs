const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(-3, new Solution().singleNumber([5, -3, 2, 5, 2]));
  expect(8, new Solution().singleNumber([8]));
});
