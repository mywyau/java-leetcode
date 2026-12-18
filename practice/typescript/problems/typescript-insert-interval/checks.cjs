const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect([[1, 7], [9, 10]], new Solution().insert([[1, 2], [4, 7], [9, 10]], [2, 5]));
  expect([[3, 4]], new Solution().insert([], [3, 4]));
});
