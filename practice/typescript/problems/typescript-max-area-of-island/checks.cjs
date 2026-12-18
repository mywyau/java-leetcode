const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(3, new Solution().maxAreaOfIsland([[1, 1, 0], [0, 1, 0], [1, 0, 1]]));
  expect(0, new Solution().maxAreaOfIsland([[0, 0]]));
});
