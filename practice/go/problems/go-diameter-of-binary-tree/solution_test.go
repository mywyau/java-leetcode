package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 3, diameterOfBinaryTree(tree(1, tree(2, leaf(3), nil), leaf(4))))
	expect(t, 0, diameterOfBinaryTree(leaf(1)))
}
