const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(2, new Solution().missingNumber([3, 0, 1]));
  expect(1, new Solution().missingNumber([0]));
});
