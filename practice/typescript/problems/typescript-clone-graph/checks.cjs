const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { GraphNode: Node } = require("./models.js");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const x = new Node(1);
  const y = new Node(2);
  x.neighbors.push(y);
  y.neighbors.push(x);
  const c = new Solution().cloneGraph(x);
  expect(true, c !== x);
  expect(1, c.val);
  expect(1, c.neighbors.length);
  const d = c.neighbors[0];
  expect(true, d !== y);
  expect(2, d.val);
  expect([c], d.neighbors);
  expect(null, new Solution().cloneGraph(null));
});
