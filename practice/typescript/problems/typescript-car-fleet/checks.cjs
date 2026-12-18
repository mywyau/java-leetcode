const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(1, new Solution().carFleet(10, [6, 2], [2, 4]));
  expect(2, new Solution().carFleet(12, [8, 2], [2, 1]));
});
