const { test } = require("node:test");
const { anyOrder } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  anyOrder([4, 7], new Solution().topKFrequent([4, 1, 7, 4, 7, 4], 2));
  anyOrder([-3], new Solution().topKFrequent([-3], 1));
});
