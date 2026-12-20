const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("both standard four-by-four arrangements", () => {
  expect(2, new Solution().countArrangements(4, []));
});

test("one valid first move is blocked", () => {
  expect(1, new Solution().countArrangements(4, [[0, 1]]));
});

test("both valid first moves are blocked", () => {
  expect(0, new Solution().countArrangements(4, [[0, 1], [0, 2]]));
});

test("larger unblocked board", () => {
  expect(10, new Solution().countArrangements(5, []));
});

test("one blocked square", () => {
  expect(0, new Solution().countArrangements(1, [[0, 0]]));
});

test("empty board", () => {
  expect(1, new Solution().countArrangements(0, []));
});
