package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	root := tree(5, tree(2, leaf(1), leaf(4)), leaf(8))
	expect(t, true, root.Left == lowestCommonAncestor(root, root.Left, root.Left.Right))
	expect(t, true, root == lowestCommonAncestor(root, root.Left.Left, root.Right))
}
