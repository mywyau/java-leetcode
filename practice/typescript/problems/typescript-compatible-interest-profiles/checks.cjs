const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("duplicates and zero mask", () => {
  expect([1, 2, 4, 4, 7, 2], new Solution().countCompatibleProfiles([0, 1, 3, 3, 4, 5, 8], [0, 1, 3, 5, 15, 8]));
});

test("sixteenth bit and repeated query", () => {
  expect([2, 5, 2, 5], new Solution().countCompatibleProfiles([0, 32768, 32769, 1, 1], [32768, 32769, 32768, 65535]));
});

test("no profiles", () => {
  expect([0, 0, 0], new Solution().countCompatibleProfiles([], [0, 1, 4]));
});

test("absent required interests", () => {
  expect([0, 0], new Solution().countCompatibleProfiles([2, 6], [4, 0]));
});

test("no queries", () => {
  expect([], new Solution().countCompatibleProfiles([1, 2], []));
});
