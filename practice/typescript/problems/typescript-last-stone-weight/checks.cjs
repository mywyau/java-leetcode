const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(2, new Solution().lastStoneWeight([7, 4, 1]));
  expect(0, new Solution().lastStoneWeight([3, 3]));
});
