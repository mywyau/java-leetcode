const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("greedy first choice is worse", () => {
  expect(5, new Solution().minimumAssignmentCost([[1, 2, 8], [2, 10, 9], [3, 1, 1]]));
});

test("two workers prefer the same shift", () => {
  expect(6, new Solution().minimumAssignmentCost([[1, 5], [1, 6]]));
});

test("diagonal assignment with no cost", () => {
  expect(0, new Solution().minimumAssignmentCost([[0, 9], [7, 0]]));
});

test("one worker", () => {
  expect(4, new Solution().minimumAssignmentCost([[4]]));
});

test("no workers", () => {
  expect(0, new Solution().minimumAssignmentCost([]));
});
