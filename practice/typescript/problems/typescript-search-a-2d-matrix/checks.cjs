const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(true, new Solution().searchMatrix([[1, 4, 8], [12, 15, 19]], 12));
  expect(false, new Solution().searchMatrix([[2, 5]], 3));
});
