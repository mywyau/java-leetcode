const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(3, new Solution().swimInWater([[0, 2], [1, 3]]));
  expect(0, new Solution().swimInWater([[0]]));
});
