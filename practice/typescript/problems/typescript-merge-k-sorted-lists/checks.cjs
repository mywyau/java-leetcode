const { test } = require("node:test");
const { chain, expect, values } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect([-1, 1, 2, 5], values(new Solution().mergeKLists([chain(1, 5), null, chain(-1, 2)])));
  expect(null, new Solution().mergeKLists([]));
});
