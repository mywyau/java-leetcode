const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  const solution = new Solution();
  expect(new Map([["a", 2], ["b", 1], ["A", 1]]), solution.frequencies("aabA"));
  expect(new Map([]), solution.frequencies(""));
  expect(new Map([["z", 4]]), solution.frequencies("zzzz"));
});
