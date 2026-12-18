const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect("408", new Solution().multiply("12", "34"));
  expect("0", new Solution().multiply("0", "902"));
});
