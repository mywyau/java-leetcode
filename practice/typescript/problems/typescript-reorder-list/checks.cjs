const { test } = require("node:test");
const { chain, expect, values } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  let head = chain(1, 2, 3, 4, 5);
  const last = head.next.next.next.next;
  new Solution().reorderList(head);
  expect([1, 5, 2, 4, 3], values(head));
  expect(true, head.next === last);
  head = chain(1, 2);
  new Solution().reorderList(head);
  expect([1, 2], values(head));
});
