const { test } = require("node:test");
const { near } = require("./check-helpers.cjs");
const { Solution } = require("./solution.js");

test("empty fractional negative and large readings", () => {
  const solution = new Solution();
  near(0.0, solution.average([]));
  near(19.25, solution.average([18.25, 19.5, 20.0]));
  near(-0.375, solution.average([-1.5, 0.75]));
  near(0.5, solution.average([0.0, 1.0]));
  near(1.0, solution.average([1.0]));
  near(3e+38, solution.average([3e+38, 3e+38]));
});
