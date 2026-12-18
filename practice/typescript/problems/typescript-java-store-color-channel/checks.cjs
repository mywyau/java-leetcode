const { test } = require("node:test");
const assert = require("node:assert/strict");
const { range } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("converts between unsigned and signed values", () => {
  const solution = new Solution();
  for (const channel of range(256)) {
    const encoded = (channel < 128 ? channel : (channel - 256));
    assert.deepEqual(solution.encodeChannel(channel), encoded);
    assert.deepEqual(solution.decodeChannel(encoded), channel);
  }
});
