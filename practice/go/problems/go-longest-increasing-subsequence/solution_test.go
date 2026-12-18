package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 3, lengthOfLis([]int{5, 1, 4, 2, 3}))
	expect(t, 1, lengthOfLis([]int{2, 2, 2}))
}
