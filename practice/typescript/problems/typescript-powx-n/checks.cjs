const { test } = require("node:test");
const { near } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  near(0.125, new Solution().myPow(2, -3));
  near(9.0, new Solution().myPow(3, 2));
  near(1.0, new Solution().myPow(-1, -((2 ** 31))));
});
