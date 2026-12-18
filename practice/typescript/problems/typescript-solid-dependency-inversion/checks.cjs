const { test } = require("node:test");
const assert = require("node:assert/strict");
const { CardGateway, Checkout } = require("./solution.js");

test("the simulated card gateway accepts positive amounts", () => {
  const checkout = new Checkout(new CardGateway());
  assert.equal(checkout.pay(1000), true);
  assert.equal(checkout.pay(0), false);
});

test("checkout calls the supplied gateway once and returns its decision", () => {
  for (const [decision, amount] of [[false, 1100], [true, 250]]) {
    const calls = [];
    const gateway = { charge(cents) { calls.push(cents); return decision; } };
    assert.equal(new Checkout(gateway).pay(amount), decision);
    assert.deepEqual(calls, [amount]);
  }
});
