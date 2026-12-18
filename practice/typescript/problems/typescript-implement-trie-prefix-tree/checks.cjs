const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Trie } = require("./solution.js");

test("examples and edge cases", () => {
  const trie = new Trie();
  trie.insert("train");
  expect(true, trie.startsWith("tra"));
  expect(false, trie.search("tra"));
  expect(true, trie.search("train"));
  expect(false, trie.startsWith("tree"));
});
