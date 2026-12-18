const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(4, new Solution().ladderLength("cat", "dog", ["cot", "cog", "dog"]));
  expect(0, new Solution().ladderLength("cat", "dog", ["cot", "cog"]));
});
