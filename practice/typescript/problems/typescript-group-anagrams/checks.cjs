const { test } = require("node:test");
const { groups } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("examples and edge cases", () => {
  groups([["arc", "car", "arc"], ["tea"]], new Solution().groupAnagrams(["arc", "tea", "car", "arc"]));
  groups([[""]], new Solution().groupAnagrams([""]));
});
