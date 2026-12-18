package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, false, isBalanced(tree(1, nil, tree(2, nil, leaf(3)))))
	expect(t, true, isBalanced(tree(1, leaf(2), leaf(3))))
}
