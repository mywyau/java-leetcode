package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	treeEq(t, tree(4, leaf(1), tree(8, leaf(6), nil)), buildTree([]int{4, 1, 8, 6}, []int{1, 4, 6, 8}))
	treeEq(t, leaf(0), buildTree([]int{0}, []int{0}))
}
