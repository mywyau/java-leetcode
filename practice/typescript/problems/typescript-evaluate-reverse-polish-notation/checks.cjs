const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(-2, new Solution().evalRpn(["7", "-3", "/"]));
  expect(13, new Solution().evalRpn(["3", "5", "2", "*", "+"]));
});
