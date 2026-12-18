package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, false, isValidBst(tree(5, tree(2, nil, leaf(7)), leaf(8))))
	expect(t, true, isValidBst(tree(0, leaf(-2147483648), leaf((2147483648-1)))))
}
