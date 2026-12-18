const { test } = require("node:test");
const { chain, expect, values } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect([0, 0, 1], values(new Solution().addTwoNumbers(chain(9, 9), chain(1))));
  expect([0], values(new Solution().addTwoNumbers(chain(0), chain(0))));
});
