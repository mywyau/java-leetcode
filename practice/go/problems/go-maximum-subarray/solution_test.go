package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 7, maxSubArray([]int{-3, 4, -2, 5, -9}))
	expect(t, -2, maxSubArray([]int{-5, -2, -8}))
}
