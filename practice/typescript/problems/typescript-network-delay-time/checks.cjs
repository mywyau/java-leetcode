const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(5, new Solution().networkDelayTime([[1, 2, 2], [2, 3, 3], [1, 3, 8]], 3, 1));
  expect(-1, new Solution().networkDelayTime([[1, 2, 1]], 2, 2));
});
