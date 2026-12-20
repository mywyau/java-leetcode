const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("cycles linked one way and isolated nodes", () => {
  expect(4, new Solution().countMutualGroups(7, [[0, 1], [1, 2], [2, 0], [2, 3], [3, 4], [4, 3], [4, 5], [5, 5]]));
});

test("single large cycle", () => {
  expect(1, new Solution().countMutualGroups(4, [[0, 1], [1, 2], [2, 3], [3, 0]]));
});

test("acyclic chain", () => {
  expect(3, new Solution().countMutualGroups(3, [[0, 1], [1, 2]]));
});

test("empty graph", () => {
  expect(0, new Solution().countMutualGroups(0, []));
});
