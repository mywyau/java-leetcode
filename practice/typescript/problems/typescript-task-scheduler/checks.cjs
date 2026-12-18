const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(7, new Solution().leastInterval([..."AAABB"], 2));
  expect(4, new Solution().leastInterval([..."AABB"], 1));
});
