package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	board := [][]int{{1, 0, 3}, {4, 5, 6}}
	setZeroes(board)
	expect(t, [][]int{{0, 0, 0}, {4, 0, 6}}, board)
	board = [][]int{{0}}
	setZeroes(board)
	expect(t, [][]int{{0}}, board)
}
