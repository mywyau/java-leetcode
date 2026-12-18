package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, [][]int{{3}, {4, 2}, {5}}, levelOrder(tree(3, tree(4, nil, leaf(5)), leaf(2))))
	expect(t, [][]int{}, levelOrder(nil))
}
