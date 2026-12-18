const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(true, new Solution().validTree(3, [[0, 1], [1, 2]]));
  expect(false, new Solution().validTree(4, [[0, 1], [1, 2], [2, 0]]));
  expect(false, new Solution().validTree(3, [[0, 1]]));
});
