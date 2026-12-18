const { test } = require("node:test");
const { anyOrder } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  anyOrder(["(())", "()()"], new Solution().generateParenthesis(2));
  anyOrder(["()"], new Solution().generateParenthesis(1));
});
