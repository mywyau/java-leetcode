const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(true, new Solution().isNStraightHand([1, 2, 2, 3, 3, 4], 3));
  expect(false, new Solution().isNStraightHand([1, 2, 4, 5], 4));
});
