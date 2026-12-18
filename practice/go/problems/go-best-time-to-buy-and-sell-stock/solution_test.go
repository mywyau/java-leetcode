package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 6, maxProfit([]int{8, 2, 4, 1, 7}))
	expect(t, 0, maxProfit([]int{4, 3, 1}))
}
