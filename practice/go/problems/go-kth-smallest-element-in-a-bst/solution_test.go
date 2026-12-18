package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	root := tree(5, tree(2, nil, leaf(3)), leaf(7))
	expect(t, 3, kthSmallest(root, 2))
	expect(t, 5, kthSmallest(root, 3))
}
