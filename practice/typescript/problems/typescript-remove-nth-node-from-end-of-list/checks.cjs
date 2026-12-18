const { test } = require("node:test");
const { chain, expect, values } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect([2, 3], values(new Solution().removeNthFromEnd(chain(1, 2, 3), 3)));
  expect([1, 3], values(new Solution().removeNthFromEnd(chain(1, 2, 3), 2)));
});
