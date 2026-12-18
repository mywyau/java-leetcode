const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Counter } = require("./solution.js");

test("examples and edge cases", () => {
  const first = new Counter(4);
  const second = new Counter(-1);
  expect(4, first.value());
  first.add(-2);
  first.add(5);
  expect(7, first.value());
  expect(-1, second.value());
  second.add(1);
  expect(0, second.value());
  expect(7, first.value());
});
