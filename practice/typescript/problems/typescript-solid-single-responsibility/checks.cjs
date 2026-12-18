const { test } = require("node:test");
const assert = require("node:assert/strict");
const { Checkout } = require("./solution.js");

test("receipts preserve the format and tax rounding", () => {
  const receipts = [];
  const checkout = new Checkout((receipt) => receipts.push(receipt));
  for (const subtotal of [1000, 127, 0]) checkout.complete(subtotal);
  assert.deepEqual(receipts, ["Total: 1100 cents", "Total: 139 cents", "Total: 0 cents"]);
});
