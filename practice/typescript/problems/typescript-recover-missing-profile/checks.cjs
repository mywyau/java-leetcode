const { test } = require("node:test");
const assert = require("node:assert/strict");
const { ProfileNotFoundError, displayName } = require("./solution.js");

test("returns the store result and passes the ID once", () => {
  const calls = [];
  const store = { lookup(id) { calls.push(id); return "Ari"; } };
  assert.equal(displayName(store, "ari-42"), "Ari");
  assert.deepEqual(calls, ["ari-42"]);
});

test("handles only a missing profile", () => {
  const missing = { lookup(id) { throw new ProfileNotFoundError(id); } };
  assert.equal(displayName(missing, "missing"), "Guest");
  const offline = new Error("Store is offline");
  const store = { lookup() { throw offline; } };
  assert.throws(() => displayName(store, "ari-42"), (error) => error === offline);
});
