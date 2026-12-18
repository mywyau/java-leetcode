const { test } = require("node:test");
const { chain, expect, values } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect([8, 4, 1], values(new Solution().reverseList(chain(1, 4, 8))));
  expect(null, new Solution().reverseList(null));
});
