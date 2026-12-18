const { test } = require("node:test");
const assert = require("node:assert/strict");
const { withdraw } = require("./solution.js");

test("valid withdrawals return the remaining balance", () => {
  assert.equal(withdraw(750, 250), 500);
  assert.equal(withdraw(750, 750), 0);
});

test("invalid amounts throw RangeError", () => {
  for (const amount of [0, -50, 751]) assert.throws(() => withdraw(750, amount), RangeError);
});
