const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("newly available tasks change the order", () => {
  expect([2, 3, 1, 0], new Solution().scheduleTasks(4, [[0, 1], [1, 3]]));
});

test("task with two prerequisites", () => {
  expect([0, 1, 2, 3, 4], new Solution().scheduleTasks(5, [[2, 0], [2, 1], [3, 1]]));
});

test("cycle with an independent task", () => {
  expect([], new Solution().scheduleTasks(3, [[0, 1], [1, 0]]));
});

test("no prerequisites", () => {
  expect([0, 1, 2], new Solution().scheduleTasks(3, []));
});

test("no tasks", () => {
  expect([], new Solution().scheduleTasks(0, []));
});
