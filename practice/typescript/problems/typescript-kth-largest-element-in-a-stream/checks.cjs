const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { KthLargest } = require("./solution.js");

test("examples and edge cases", () => {
  const stream = new KthLargest(2, [3, 5]);
  expect(5, stream.add(8));
  expect(5, stream.add(1));
  expect(8, stream.add(9));
});
