const { test } = require("node:test");
const assert = require("node:assert/strict");
const { Solution } = require("./solution.js");

test("found and missing targets", () => {
  const nums = [-5, 0, 4, 9, 12];
  const cases = [[nums, 9, 3], [nums, -5, 0], [nums, 12, 4], [nums, 3, -1], [[1, 2], 2, 1], [[7], 8, -1], [[7], 7, 0]];
  for (const [values, target, expected] of cases) {
    assert.deepEqual(new Solution().search(values.slice(), target), expected);
  }
});
