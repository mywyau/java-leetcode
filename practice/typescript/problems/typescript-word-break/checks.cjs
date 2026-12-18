const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(true, new Solution().wordBreak("gogocat", ["go", "cat"]));
  expect(false, new Solution().wordBreak("gocap", ["go", "cat"]));
});
