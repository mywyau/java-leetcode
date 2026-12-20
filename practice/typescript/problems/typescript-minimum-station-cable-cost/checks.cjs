const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("choose cheap edges and skip a cycle", () => {
  expect(6, new Solution().minimumCableCost(4, [[0, 1, 3], [1, 2, 1], [1, 3, 8], [2, 3, 2], [0, 3, 7], [1, 3, 2]]));
});

test("disconnected stations", () => {
  expect(-1, new Solution().minimumCableCost(4, [[0, 1, 2], [2, 3, 4]]));
});

test("parallel cables and a free connection", () => {
  expect(1, new Solution().minimumCableCost(3, [[0, 1, 8], [0, 1, 1], [0, 2, 0]]));
});

test("one station", () => {
  expect(0, new Solution().minimumCableCost(1, []));
});

test("no stations", () => {
  expect(0, new Solution().minimumCableCost(0, []));
});
