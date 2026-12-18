package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 1, canCompleteCircuit([]int{1, 4, 2}, []int{3, 2, 2}))
	expect(t, -1, canCompleteCircuit([]int{1, 1}, []int{2, 1}))
}
