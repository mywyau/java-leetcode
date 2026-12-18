package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, true, mergeTriplets([][]int{{2, 1, 3}, {1, 4, 2}}, []int{2, 4, 3}))
	expect(t, false, mergeTriplets([][]int{{3, 4, 3}, {2, 1, 2}}, []int{2, 4, 3}))
}
