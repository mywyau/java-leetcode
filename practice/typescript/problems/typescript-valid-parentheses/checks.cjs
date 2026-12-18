const { test } = require("node:test");
const assert = require("node:assert/strict");
const { Solution } = require("./solution.js");

test("nested unmatched and mismatched brackets", () => {
  const cases = [["([]){}", true], ["([)]", false], [")", false], ["(()", false], ["(]", false], ["()[]{}", true]];
  for (const [brackets, expected] of cases) {
    assert.equal(new Solution().isValid(brackets), expected);
  }
});
