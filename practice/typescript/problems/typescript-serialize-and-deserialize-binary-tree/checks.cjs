const { test } = require("node:test");
const { tree, treeEq } = require("./check-helpers.cjs");
const { Codec } = require("./solution.js");

test("examples and edge cases", () => {
  const codec = new Codec();
  const root = tree(-3, null, tree(2, tree(2), null));
  treeEq(root, new Codec().deserialize(codec.serialize(root)));
  treeEq(null, new Codec().deserialize(codec.serialize(null)));
});
