const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(3, new Solution().orangesRotting([[2, 1, 1], [0, 1, 1]]));
  expect(-1, new Solution().orangesRotting([[2, 0, 1]]));
  expect(0, new Solution().orangesRotting([[0, 2]]));
});
