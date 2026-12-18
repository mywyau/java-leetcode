const { test } = require("node:test");
const assert = require("node:assert/strict");
const { parsePort } = require("./solution.js");

test("parses valid ports and surrounding whitespace", () => {
  for (const [text, expected] of [["  8080 ", 8080], ["00443", 443], ["65535", 65535], ["1", 1], ["\t42\n", 42]]) {
    assert.equal(parsePort(text, 3000), expected, text);
  }
});

test("returns the supplied fallback for invalid ports", () => {
  const invalid = ["", "  ", "oops", "0", "65536", "9999999999999999999", "-1", "+80", "1_000", "8.5", "８０"];
  for (const text of invalid) assert.equal(parsePort(text, 3000), 3000, text);
  assert.equal(parsePort("invalid", 5173), 5173);
});
