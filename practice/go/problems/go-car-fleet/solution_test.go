package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 1, carFleet(10, []int{6, 2}, []int{2, 4}))
	expect(t, 2, carFleet(12, []int{8, 2}, []int{2, 1}))
}
