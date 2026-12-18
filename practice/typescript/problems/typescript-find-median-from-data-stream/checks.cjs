const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { MedianFinder } = require("./solution.js");

test("examples and edge cases", () => {
  const stream = new MedianFinder();
  stream.addNum(-2);
  stream.addNum(4);
  expect(1.0, stream.findMedian());
  stream.addNum(3);
  expect(3.0, stream.findMedian());
});
