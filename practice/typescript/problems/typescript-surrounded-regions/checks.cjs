const { test } = require("node:test");
const { chars, expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const board = chars("XXXX", "XOOX", "XXXX", "XOXX");
  new Solution().solve(board);
  expect(chars("XXXX", "XXXX", "XXXX", "XOXX"), board);
  const row = chars("OO");
  new Solution().solve(row);
  expect(chars("OO"), row);
});
