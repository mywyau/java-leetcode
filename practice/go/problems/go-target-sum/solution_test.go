package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 5, findTargetSumWays([]int{1, 1, 1, 1, 1}, 3))
	expect(t, 4, findTargetSumWays([]int{0, 0, 2}, 2))
}
