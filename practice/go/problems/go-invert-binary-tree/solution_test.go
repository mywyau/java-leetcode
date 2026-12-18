package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	treeEq(t, tree(3, leaf(5), tree(1, nil, leaf(2))), invertTree(tree(3, tree(1, leaf(2), nil), leaf(5))))
	expect(t, nil, invertTree(nil))
}
