const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { RandomNode: Node } = require("./models.js");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const first = new Node(4);
  first.next = new Node(8);
  first.random = first.next;
  first.next.random = first.next;
  const copy = new Solution().copyRandomList(first);
  expect(true, copy !== first && copy.next !== first.next);
  expect(4, copy.val);
  expect(8, copy.next.val);
  expect(true, copy.random === copy.next && copy.next.random === copy.next);
  expect(null, copy.next.next);
  expect(null, new Solution().copyRandomList(null));
});
