const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(3, new Solution().countComponents(5, [[0, 2], [2, 3]]));
  expect(1, new Solution().countComponents(1, []));
});
