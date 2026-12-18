const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const inf = ((2 ** 31) - 1);
  const rooms = [[0, inf, -1, inf], [inf, inf, -1, inf]];
  new Solution().wallsAndGates(rooms);
  expect([[0, 1, -1, inf], [1, 2, -1, inf]], rooms);
});
