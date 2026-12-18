package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 3, maxProfit([]int{1, 2, 3, 0, 2}))
	expect(t, 0, maxProfit([]int{5, 4, 3}))
}
