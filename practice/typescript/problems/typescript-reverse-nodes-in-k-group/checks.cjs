const { test } = require("node:test");
const { chain, expect, values } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const head = chain(2, 4, 6, 8, 9);
  const second = head.next;
  const result = new Solution().reverseKGroup(head, 2);
  expect(true, result === second);
  expect([4, 2, 8, 6, 9], values(result));
  expect([1], values(new Solution().reverseKGroup(chain(1), 1)));
});
