const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(4, new Solution().change(5, [1, 2, 5]));
  expect(1, new Solution().change(0, [2]));
  expect(0, new Solution().change(3, [2]));
});
