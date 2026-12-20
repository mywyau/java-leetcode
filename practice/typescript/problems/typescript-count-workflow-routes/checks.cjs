const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("task IDs are not a topological order", () => {
  expect(3, new Solution().countRoutes(6, [[4, 2], [4, 0], [2, 0], [2, 5], [0, 5]], 4, 5));
});

test("count shared branch once per path", () => {
  expect(3, new Solution().countRoutes(4, [[0, 1], [0, 2], [1, 2], [1, 3], [2, 3]], 0, 3));
});

test("cannot reach destination", () => {
  expect(0, new Solution().countRoutes(4, [[0, 1], [2, 3]], 0, 3));
});

test("one empty path", () => {
  expect(1, new Solution().countRoutes(2, [[0, 1]], 1, 1));
});

test("path count exceeds the modulus", () => {
  const layers = 31;
  const links = [];
  for (let layer = 0; layer < layers; layer++) {
    const start = 3 * layer;
    links.push([start, start + 1], [start, start + 2],
      [start + 1, start + 3], [start + 2, start + 3]);
  }
  expect(147483634, new Solution().countRoutes(3 * layers + 1, links, 0, 3 * layers));
});
