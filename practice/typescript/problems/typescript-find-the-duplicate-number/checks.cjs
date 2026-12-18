const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const nums = [3, 1, 3, 4, 2];
  expect(3, new Solution().findDuplicate(nums));
  expect([3, 1, 3, 4, 2], nums);
  expect(1, new Solution().findDuplicate([1, 1]));
});
