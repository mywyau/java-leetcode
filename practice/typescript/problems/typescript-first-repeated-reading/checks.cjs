const { test } = require("node:test");
const assert = require("node:assert/strict");
const { firstRepeat } = require("./solution.js");

test("returns the value whose repeat arrives first", () => {
  assert.deepEqual(firstRepeat([8, 3, 3, 8]), 3);
  assert.deepEqual(firstRepeat([-2, 0, -2, 0]), -2);
  assert.deepEqual(firstRepeat([0, 0]), 0);
});

test("returns null when all values are distinct", () => {
  assert.equal(firstRepeat([4, 2, 1]), null);
  assert.equal(firstRepeat([]), null);
});
