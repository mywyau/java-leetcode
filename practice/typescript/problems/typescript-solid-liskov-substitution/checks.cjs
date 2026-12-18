const { test } = require("node:test");
const assert = require("node:assert/strict");
const { CardPayment, Checkout, GiftCardPayment, RefundDesk } = require("./solution.js");

test("card and gift card both work at checkout", () => {
  const checkout = new Checkout();
  assert.equal(checkout.pay(new CardPayment(), 1000), "Card paid 1000 cents");
  assert.equal(checkout.pay(new GiftCardPayment(), 600), "Gift card paid 600 cents");
});

test("only cards offer refunds", () => {
  assert.equal(new RefundDesk().refund(new CardPayment(), 400), "Card refunded 400 cents");
  assert.ok(!("refund" in new GiftCardPayment()));
});
