package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	board := chars("XXXX", "XOOX", "XXXX", "XOXX")
	solve(board)
	expect(t, chars("XXXX", "XXXX", "XXXX", "XOXX"), board)
	row := chars("OO")
	solve(row)
	expect(t, chars("OO"), row)
}
