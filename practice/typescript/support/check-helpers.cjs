const assert = require("node:assert/strict");
const { isDeepStrictEqual } = require("node:util");
const { ListNode, TreeNode } = require("./models.js");

function chars(...rows) {
  return rows.map((row) => [...row]);
}

function chain(...items) {
  return items.reduceRight((head, val) => new ListNode(val, head), null);
}

function values(head) {
  const visited = new Set();
  const result = [];
  for (let node = head; node !== null; node = node.next) {
    assert.ok(!visited.has(node), "The result contains a cycle");
    visited.add(node);
    result.push(node.val);
  }
  return result;
}

function tree(val, left = null, right = null) {
  return new TreeNode(val, left, right);
}

function shape(node) {
  return node === null ? null : [node.val, shape(node.left), shape(node.right)];
}

function treeEq(expected, actual) {
  assert.deepEqual(shape(actual), shape(expected));
}

function expect(expected, actual) {
  assert.deepEqual(actual, expected);
}

function near(expected, actual) {
  assert.ok(Math.abs(expected - actual) <= 1e-9 * Math.max(1, Math.abs(expected)), `Expected ${expected}, got ${actual}`);
}

function anyOrder(expected, actual, equals = isDeepStrictEqual) {
  assert.equal(actual.length, expected.length);
  const remaining = [...actual];
  for (const item of expected) {
    const index = remaining.findIndex((candidate) => equals(candidate, item));
    assert.notEqual(index, -1, `Expected to find ${JSON.stringify(item)} in ${JSON.stringify(actual)}`);
    remaining.splice(index, 1);
  }
}

function groups(expected, actual) {
  anyOrder(expected, actual, (left, right) => {
    try {
      anyOrder(left, right);
      return true;
    } catch (error) {
      if (!(error instanceof assert.AssertionError)) throw error;
      return false;
    }
  });
}

function range(end) {
  return Array.from({ length: end }, (_, index) => index);
}

module.exports = { anyOrder, chain, chars, expect, groups, near, range, tree, treeEq, values };
