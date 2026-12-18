const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const flights = [[0, 1, 2], [1, 2, 2], [0, 2, 9]];
  expect(9, new Solution().findCheapestPrice(3, flights, 0, 2, 0));
  expect(4, new Solution().findCheapestPrice(3, flights, 0, 2, 1));
  expect(-1, new Solution().findCheapestPrice(3, flights, 2, 0, 2));
});
