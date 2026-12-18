const { test } = require("node:test");
const { anyOrder } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  anyOrder([["a", "a", "b"], ["aa", "b"]], new Solution().partition("aab"));
  anyOrder([["z"]], new Solution().partition("z"));
});
