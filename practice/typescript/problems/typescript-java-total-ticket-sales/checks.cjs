const { test } = require("node:test");
const assert = require("node:assert/strict");
const { totalTickets } = require("./solution.js");

test("adds each day", () => {
  assert.deepEqual(totalTickets([2, 0, 5]), 7);
  assert.deepEqual(totalTickets([8]), 8);
});

test("handles no sales or large counts", () => {
  assert.deepEqual(totalTickets([]), 0);
  assert.deepEqual(totalTickets([3000000000, 1]), 3000000001);
});
