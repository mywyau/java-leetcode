package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, -3, singleNumber([]int{5, -3, 2, 5, 2}))
	expect(t, 8, singleNumber([]int{8}))
}
