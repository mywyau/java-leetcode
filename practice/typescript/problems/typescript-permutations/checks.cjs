const { test } = require("node:test");
const { anyOrder } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  anyOrder([[2, 5], [5, 2]], new Solution().permute([2, 5]));
  anyOrder([[8]], new Solution().permute([8]));
});
