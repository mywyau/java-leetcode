const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const solution = new Solution();
  expect(new Map([]), solution.indexLabels([], []));
  expect(new Map([[3, "Packed"]]), solution.indexLabels([3], ["Packed"]));
  expect(new Map([[17, "Ready"], [42, "Packed"]]), solution.indexLabels([42, 17, 42], ["Draft", "Ready", "Packed"]));
  const labels = solution.indexLabels([4, 8], ["Ready", "Ready"]);
  expect("Ready", labels.get(4));
  expect("Ready", labels.get(8));
  expect(false, labels.has(5));
});
