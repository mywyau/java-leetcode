const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { ListNode } = require("./models.js");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const solution = new Solution();
  const tail = new ListNode(4);
  const middle = new ListNode(7, tail);
  const head = new ListNode(4, middle);
  expect([4, 7, 4], solution.readValues(head));
  expect(true, head.next === middle && middle.next === tail && tail.next === null);
  expect([], solution.readValues(null));
  expect([-2], solution.readValues(new ListNode(-2)));
});
