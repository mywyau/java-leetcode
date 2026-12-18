const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(6, new Solution().minCostConnectPoints([[0, 0], [2, 0], [2, 4]]));
  expect(0, new Solution().minCostConnectPoints([[-1, 3]]));
});
