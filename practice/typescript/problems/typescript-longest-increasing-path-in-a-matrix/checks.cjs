const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(4, new Solution().longestIncreasingPath([[1, 2], [4, 3]]));
  expect(1, new Solution().longestIncreasingPath([[9, 9]]));
});
