package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, false, isSameTree(tree(1, leaf(2), nil), tree(1, nil, leaf(2))))
	expect(t, true, isSameTree(leaf(3), leaf(3)))
}
