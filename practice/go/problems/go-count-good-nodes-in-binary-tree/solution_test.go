package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 3, goodNodes(tree(3, tree(2, leaf(3), nil), leaf(4))))
	expect(t, 1, goodNodes(leaf(-2)))
}
