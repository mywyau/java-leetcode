const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(true, new Solution().canFinish(3, [[2, 1], [1, 0]]));
  expect(false, new Solution().canFinish(2, [[0, 1], [1, 0]]));
});
