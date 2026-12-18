const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(4, new Solution().longestConsecutive([8, 2, 4, 1, 3, 2]));
  expect(0, new Solution().longestConsecutive([]));
});
