const { test } = require("node:test");
const assert = require("node:assert/strict");
const { AllInOneMachine, ArchiveDesk, CheckoutCounter, ReceiptPrinter } = require("./solution.js");

test("each desk accepts a device with its one required operation", () => {
  const checkout = new CheckoutCounter();
  const archive = new ArchiveDesk();
  const allInOne = new AllInOneMachine();
  assert.equal(checkout.printReceipt(allInOne, "Order 42"), "Printed: Order 42");
  assert.equal(archive.scan(allInOne), "Scanned document");
  assert.equal(checkout.printReceipt({ print: (receipt) => `Printed copy: ${receipt}` }, "Order 42"), "Printed copy: Order 42");
  assert.equal(archive.scan({ scan: () => "Scanned invoice" }), "Scanned invoice");
});

test("a receipt printer only offers printing", () => {
  const printer = new ReceiptPrinter();
  assert.equal(new CheckoutCounter().printReceipt(printer, "Order 43"), "Printed: Order 43");
  assert.ok(!("scan" in printer));
});
