from collections import Counter
from math import isclose
from unittest import TestCase

from models import ListNode, TreeNode


def chars(*rows):
    return [list(row) for row in rows]


def chain(*items):
    head = None
    for item in reversed(items):
        head = ListNode(item, head)
    return head


def values(head):
    visited = set()
    result = []
    while head is not None:
        if head in visited:
            raise AssertionError("The result contains a cycle")
        visited.add(head)
        result.append(head.val)
        head = head.next
    return result


def tree_shape(root):
    if root is None:
        return None
    return root.val, tree_shape(root.left), tree_shape(root.right)


def _hashable(value):
    return tuple(map(_hashable, value)) if isinstance(value, (list, tuple)) else value


class PracticeChecks(TestCase):
    def expect(self, expected, actual):
        if isinstance(expected, bool):
            self.assertIs(actual, expected)
        else:
            self.assertEqual(actual, expected)

    def near(self, expected, actual):
        self.assertTrue(isclose(actual, expected, rel_tol=1e-9, abs_tol=1e-9), f"Expected {expected}, got {actual}")

    def any_order(self, expected, actual):
        self.assertCountEqual(list(map(_hashable, actual)), list(map(_hashable, expected)))

    def groups(self, expected, actual):
        self.assertCountEqual([Counter(group) for group in actual], [Counter(group) for group in expected])

    def tree_eq(self, expected, actual):
        self.assertEqual(tree_shape(actual), tree_shape(expected))


tree = TreeNode
