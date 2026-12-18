const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(3, new Solution().numDecodings("226"));
  expect(1, new Solution().numDecodings("10"));
  expect(0, new Solution().numDecodings("06"));
});
