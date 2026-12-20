const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("overlapping matches", () => {
  expect([0, 2], new Solution().patternPositions("ababa", "aba"));
});

test("overlaps of the same character", () => {
  expect([0, 1, 2], new Solution().patternPositions("aaaaa", "aaa"));
});

test("reuse a partial match", () => {
  expect([2], new Solution().patternPositions("abababc", "ababc"));
});

test("whole text matches", () => {
  expect([0], new Solution().patternPositions("fox", "fox"));
});

test("pattern longer than text", () => {
  expect([], new Solution().patternPositions("ab", "abc"));
});

test("no matches", () => {
  expect([], new Solution().patternPositions("abab", "baa"));
});

test("empty pattern", () => {
  expect([], new Solution().patternPositions("abc", ""));
});

test("empty text", () => {
  expect([], new Solution().patternPositions("", "a"));
});
