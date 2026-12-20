const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("zero is excluded", () => {
  expect(0, new Solution().countDistinctNeighbours(0));
});

test("all single digits count", () => {
  expect(9, new Solution().countDistinctNeighbours(9));
});

test("a repeated pair", () => {
  expect(19, new Solution().countDistinctNeighbours(20));
});

test("leading zeroes do not count as a pair", () => {
  expect(90, new Solution().countDistinctNeighbours(100));
});

test("internal zero is allowed", () => {
  expect(91, new Solution().countDistinctNeighbours(101));
});

test("an exact power of ten", () => {
  expect(819, new Solution().countDistinctNeighbours(1000));
});

test("large limit", () => {
  expect(435848049, new Solution().countDistinctNeighbours(1000000000));
});
