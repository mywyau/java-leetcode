package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 2, coinChange([]int{1, 3, 4}, 6))
	expect(t, -1, coinChange([]int{2}, 3))
	expect(t, 0, coinChange([]int{5}, 0))
}
