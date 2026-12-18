const { test } = require("node:test");
const { anyOrder } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  anyOrder([[1, 6], [8, 9]], new Solution().merge([[3, 6], [8, 9], [1, 3]]));
  anyOrder([[1, 5]], new Solution().merge([[1, 5], [2, 3]]));
});
