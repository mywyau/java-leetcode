const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Codec } = require("./solution.js");

test("examples and edge cases", () => {
  const codec = new Codec();
  const words = ["", "3#a", "#", ""];
  expect(words, new Codec().decode(codec.encode(words)));
  expect([], new Codec().decode(codec.encode([])));
});
