const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(7, new Solution().trap([3, 0, 2, 0, 4]));
  expect(0, new Solution().trap([1, 2, 3]));
});
