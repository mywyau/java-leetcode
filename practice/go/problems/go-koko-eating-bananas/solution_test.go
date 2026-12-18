package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 4, minEatingSpeed([]int{3, 6, 7, 11}, 8))
	expect(t, 9, minEatingSpeed([]int{9, 2}, 2))
}
