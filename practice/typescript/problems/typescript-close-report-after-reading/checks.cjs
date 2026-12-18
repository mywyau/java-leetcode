const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readReport } = require("./solution.js");

test("returns text and closes after reading", () => {
  const calls = [];
  const report = {
    read() { calls.push("read"); return "daily report"; },
    close() { calls.push("close"); },
  };
  assert.equal(readReport(report), "daily report");
  assert.deepEqual(calls, ["read", "close"]);
});

test("closes after a read error and propagates the same error", () => {
  const calls = [];
  const failure = new Error("Read failed");
  const report = {
    read() { calls.push("read"); throw failure; },
    close() { calls.push("close"); },
  };
  assert.throws(() => readReport(report), (error) => error === failure);
  assert.deepEqual(calls, ["read", "close"]);
});
