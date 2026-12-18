const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(3, new Solution().lengthOfLis([5, 1, 4, 2, 3]));
  expect(1, new Solution().lengthOfLis([2, 2, 2]));
});
