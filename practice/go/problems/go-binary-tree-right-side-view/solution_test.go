package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, []int{1, 3, 4}, rightSideView(tree(1, tree(2, leaf(4), nil), leaf(3))))
	expect(t, []int{}, rightSideView(nil))
}
