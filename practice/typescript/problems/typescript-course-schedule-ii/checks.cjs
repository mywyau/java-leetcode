const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect([0, 2, 1], new Solution().findOrder(3, [[2, 0], [1, 2]]));
  expect([], new Solution().findOrder(2, [[0, 1], [1, 0]]));
});
