const { test } = require("node:test");
const assert = require("node:assert/strict");
const { countCodes } = require("./solution.js");

test("counts each distinct code", () => {
  assert.deepEqual(countCodes(["pen", "pad", "pen"]), new Map([["pen", 2], ["pad", 1]]));
  assert.deepEqual(countCodes(["A", "a", "A"]), new Map([["a", 1], ["A", 2]]));
});

test("handles an empty list", () => {
  assert.deepEqual(countCodes([]), new Map([]));
});
