const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { WordDictionary } = require("./solution.js");

test("examples and edge cases", () => {
  const words = new WordDictionary();
  words.addWord("map");
  words.addWord("mop");
  expect(true, words.search("m.p"));
  expect(false, words.search("m..p"));
  expect(false, words.search("mat"));
});
