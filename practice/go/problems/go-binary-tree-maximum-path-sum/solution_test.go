package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 9, maxPathSum(tree(-8, tree(3, leaf(2), leaf(4)), leaf(1))))
	expect(t, -3, maxPathSum(leaf(-3)))
}
