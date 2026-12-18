const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(true, new Solution().canAttendMeetings([[5, 7], [1, 5]]));
  expect(false, new Solution().canAttendMeetings([[1, 8], [3, 4]]));
});
