const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  expect(["JFK", "NRT", "JFK", "KUL"], new Solution().findItinerary([["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]]));
  expect(["JFK", "LAX"], new Solution().findItinerary([["JFK", "LAX"]]));
});
