package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 4, longestConsecutive([]int{8, 2, 4, 1, 3, 2}))
	expect(t, 0, longestConsecutive([]int{}))
}
