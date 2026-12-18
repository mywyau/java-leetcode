const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(1073741824, new Solution().reverseBits(2));
  expect(1, new Solution().reverseBits(2147483648));
});
