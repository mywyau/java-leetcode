const { test } = require("node:test");
const assert = require("node:assert/strict");
const { Solution } = require("./solution.js");

test("mutates the input and preserves nonzero order", () => {
  const cases = [[[0, 3, 0, -1, 3], [3, -1, 3, 0, 0]], [[2, 0, 0, 1], [2, 1, 0, 0]], [[4, -2, 1], [4, -2, 1]], [[0, 0], [0, 0]], [[7], [7]]];
  for (const [values, expected] of cases) {
    new Solution().moveZeroes(values);
    assert.deepEqual(values, expected);
  }
});
