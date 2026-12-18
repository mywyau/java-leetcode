const { test } = require("node:test");
const { chain, expect, values } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect([1, 2, 2, 3], values(new Solution().mergeTwoLists(chain(2, 3), chain(1, 2))));
  expect([4], values(new Solution().mergeTwoLists(null, chain(4))));
});
