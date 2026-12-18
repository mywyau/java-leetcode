const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(2, new Solution().minMeetingRooms([[1, 5], [2, 4], [5, 8]]));
  expect(1, new Solution().minMeetingRooms([[1, 2], [2, 3]]));
});
