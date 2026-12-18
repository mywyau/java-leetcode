package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, []int{4, 4, 3}, maxSlidingWindow([]int{1, 4, 2, 3}, 2))
	expect(t, []int{-3, -5}, maxSlidingWindow([]int{-3, -5}, 1))
}
