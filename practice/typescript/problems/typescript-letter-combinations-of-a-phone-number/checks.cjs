const { test } = require("node:test");
const { anyOrder } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  anyOrder(["p", "q", "r", "s"], new Solution().letterCombinations("7"));
  anyOrder(["ad", "ae", "af", "bd", "be", "bf", "cd", "ce", "cf"], new Solution().letterCombinations("23"));
});
