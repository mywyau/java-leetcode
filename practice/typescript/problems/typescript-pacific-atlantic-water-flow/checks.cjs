const { test } = require("node:test");
const { anyOrder } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  anyOrder([[0, 1], [1, 0], [1, 1]], new Solution().pacificAtlantic([[1, 2], [3, 4]]));
  anyOrder([[0, 0]], new Solution().pacificAtlantic([[8]]));
});
