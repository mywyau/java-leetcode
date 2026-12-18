package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 3, maxDepth(tree(1, nil, tree(2, leaf(3), nil))))
	expect(t, 0, maxDepth(nil))
}
