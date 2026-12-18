const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect("abc", new Solution().alienOrder(["a", "b", "c"]));
  expect("", new Solution().alienOrder(["abc", "ab"]));
  expect("", new Solution().alienOrder(["a", "b", "a"]));
});
