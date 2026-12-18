const { test } = require("node:test");
const assert = require("node:assert/strict");
const { createLabels } = require("./solution.js");

test("preserves order and duplicates", () => {
  const ids = [7, 2, 7, 0];
  assert.deepEqual(createLabels(ids), ["Label for 7", "Label for 2", "Label for 7", "Label for 0"]);
  assert.deepEqual(ids, [7, 2, 7, 0]);
});

test("handles an empty list", () => {
  assert.deepEqual(createLabels([]), []);
});
