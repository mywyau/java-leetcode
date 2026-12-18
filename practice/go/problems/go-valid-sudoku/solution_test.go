package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	board := chars("1........", ".........", ".........", ".........", "....1....", ".........", ".........", ".........", ".........")
	expect(t, true, isValidSudoku(board))
	board[1][1] = '1'
	expect(t, false, isValidSudoku(board))
}
