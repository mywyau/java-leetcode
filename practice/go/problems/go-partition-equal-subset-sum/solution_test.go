package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, true, canPartition([]int{1, 5, 11, 5}))
	expect(t, false, canPartition([]int{2, 2, 3, 5}))
}
