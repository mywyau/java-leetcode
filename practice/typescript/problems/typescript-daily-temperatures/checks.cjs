const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect([2, 1, 0, 0], new Solution().dailyTemperatures([30, 30, 35, 20]));
  expect([0], new Solution().dailyTemperatures([50]));
});
