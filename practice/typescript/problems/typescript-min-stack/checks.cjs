const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { MinStack } = require("./solution.js");

test("examples and edge cases", () => {
  const stack = new MinStack();
  stack.push(5);
  stack.push(2);
  stack.push(2);
  stack.pop();
  expect(2, stack.getMin());
  stack.pop();
  expect(5, stack.top());
  expect(5, stack.getMin());
});
