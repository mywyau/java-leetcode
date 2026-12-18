package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, true, searchMatrix([][]int{{1, 4, 8}, {12, 15, 19}}, 12))
	expect(t, false, searchMatrix([][]int{{2, 5}}, 3))
}
