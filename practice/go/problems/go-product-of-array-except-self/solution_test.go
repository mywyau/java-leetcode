package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, []int{12, 8, 6}, productExceptSelf([]int{2, 3, 4}))
	expect(t, []int{0, -6, 0}, productExceptSelf([]int{-2, 0, 3}))
}
