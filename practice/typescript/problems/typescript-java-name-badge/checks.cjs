const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { NameBadge } = require("./solution.js");

test("examples and edge cases", () => {
  const jo = new NameBadge("Jo");
  const li = new NameBadge("Li");
  expect("Hi, I'm Jo", jo.greeting());
  expect("Hi, I'm Li", li.greeting());
  expect("Hi, I'm Jo", jo.greeting());
});
