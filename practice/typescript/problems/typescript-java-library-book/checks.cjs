const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { LibraryBook } = require("./solution.js");

test("examples and edge cases", () => {
  const first = new LibraryBook();
  const second = new LibraryBook();
  expect(true, first.isAvailable());
  expect(true, first.borrow());
  expect(false, first.isAvailable());
  expect(false, first.borrow());
  expect(true, second.isAvailable());
  first.giveBack();
  first.giveBack();
  expect(true, first.isAvailable());
  expect(true, first.borrow());
});
