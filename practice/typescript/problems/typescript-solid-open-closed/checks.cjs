const { test } = require("node:test");
const assert = require("node:assert/strict");
const { LoyaltyDiscount, NoDiscount, PriceCalculator, TenPercentDiscount } = require("./solution.js");

test("existing discounts stay the same", () => {
  const prices = new PriceCalculator();
  assert.equal(prices.total(1000, new NoDiscount()), 1000);
  assert.equal(prices.total(1000, new TenPercentDiscount()), 900);
  assert.equal(prices.total(127, new TenPercentDiscount()), 115);
});

test("the calculator uses new discounts and the loyalty cap", () => {
  const prices = new PriceCalculator();
  assert.equal(prices.total(1000, { amountOff: (subtotal) => Math.floor(subtotal / 4) }), 750);
  for (const [subtotal, total] of [[1000, 800], [150, 0], [0, 0]]) {
    assert.equal(prices.total(subtotal, new LoyaltyDiscount()), total);
  }
});
