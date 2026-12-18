const { test } = require("node:test");
const { anyOrder } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  anyOrder([[1, 0], [0, -2]], new Solution().kClosest([[8, 8], [0, -2], [1, 0]], 2));
  anyOrder([[-1, -1]], new Solution().kClosest([[-1, -1]], 1));
});
