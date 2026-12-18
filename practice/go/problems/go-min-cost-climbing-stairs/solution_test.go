package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 3, minCostClimbingStairs([]int{1, 9, 1, 9, 1}))
	expect(t, 2, minCostClimbingStairs([]int{8, 2}))
}
