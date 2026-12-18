const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(2, new Solution().jump([2, 3, 0, 1, 4]));
  expect(0, new Solution().jump([0]));
});
