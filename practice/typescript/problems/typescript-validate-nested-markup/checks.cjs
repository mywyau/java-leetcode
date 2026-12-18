const { test } = require("node:test");
const assert = require("node:assert/strict");
const { hasValidNesting } = require("./solution.js");

test("accepts valid nesting", () => {
  assert.equal(hasValidNesting(["<a>", "<b>", "</b>", "</a>", "<a>", "</a>"]), true);
  assert.equal(hasValidNesting(["<note>", "<note>", "</note>", "</note>"]), true);
  assert.equal(hasValidNesting([]), true);
});

test("rejects incorrect nesting and unmatched tags", () => {
  assert.equal(hasValidNesting(["<a>", "<b>", "</a>", "</b>"]), false);
  assert.equal(hasValidNesting(["</a>"]), false);
  assert.equal(hasValidNesting(["<a>"]), false);
});
