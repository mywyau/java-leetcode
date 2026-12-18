package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	board := [][]int{{1, 2, 3}, {4, 5, 6}, {7, 8, 9}}
	rotate(board)
	expect(t, [][]int{{7, 4, 1}, {8, 5, 2}, {9, 6, 3}}, board)
	one := [][]int{{7}}
	rotate(one)
	expect(t, [][]int{{7}}, one)
}
