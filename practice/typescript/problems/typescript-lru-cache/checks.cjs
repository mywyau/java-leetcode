const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { LRUCache } = require("./solution.js");

test("examples and edge cases", () => {
  const cache = new LRUCache(2);
  cache.put(1, 5);
  cache.put(2, 6);
  expect(5, cache.get(1));
  cache.put(3, 7);
  expect(-1, cache.get(2));
  cache.put(1, 8);
  expect(8, cache.get(1));
  expect(7, cache.get(3));
});
