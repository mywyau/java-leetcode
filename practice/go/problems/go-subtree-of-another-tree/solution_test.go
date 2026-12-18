package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, true, isSubtree(tree(2, leaf(4), leaf(5)), leaf(4)))
	expect(t, false, isSubtree(tree(2, tree(4, leaf(1), nil), nil), leaf(4)))
}
