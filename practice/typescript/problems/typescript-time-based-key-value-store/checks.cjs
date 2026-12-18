const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { TimeMap } = require("./solution.js");

test("examples and edge cases", () => {
  const map = new TimeMap();
  map.set("x", "a", 2);
  map.set("x", "b", 6);
  expect("a", map.get("x", 5));
  expect("b", map.get("x", 6));
  expect("", map.get("x", 1));
  expect("", map.get("y", 8));
});
