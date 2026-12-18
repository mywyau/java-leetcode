const { test } = require("node:test");
const { chain, expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const head = chain(4, 4, 2);
  expect(false, new Solution().hasCycle(head));
  head.next.next.next = head.next;
  expect(true, new Solution().hasCycle(head));
  expect(false, new Solution().hasCycle(null));
});
