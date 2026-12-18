const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(1, new Solution().canCompleteCircuit([1, 4, 2], [3, 2, 2]));
  expect(-1, new Solution().canCompleteCircuit([1, 1], [2, 1]));
});
