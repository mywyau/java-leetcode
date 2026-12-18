const { test } = require("node:test");
const assert = require("node:assert/strict");
const { isAvailable } = require("./solution.js");

test("open and taken seats", () => {
  const seats = [["O", "X"], ["O"]];
  assert.equal(isAvailable(seats, 1, 0), true);
  assert.equal(isAvailable(seats, 0, 1), false);
});

test("positions outside the chart", () => {
  const seats = [["O", "X"], ["O"], []];
  for (const [row, column] of [[-1, 0], [1, -1], [1, 1], [2, 0], [3, 0]]) {
    assert.equal(isAvailable(seats, row, column), false);
  }
  assert.equal(isAvailable([], 0, 0), false);
});
