package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 167, maxCoins([]int{3, 1, 5, 8}))
	expect(t, 10, maxCoins([]int{1, 5}))
}
