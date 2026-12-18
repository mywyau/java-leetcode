const { test } = require("node:test");
const { anyOrder, chars } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  anyOrder(["cat", "car"], new Solution().findWords(chars("cat", "xrx"), ["cat", "car", "cac", "dog"]));
  anyOrder([], new Solution().findWords(chars("a"), ["aa"]));
});
