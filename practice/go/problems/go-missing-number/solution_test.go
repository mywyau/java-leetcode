package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 2, missingNumber([]int{3, 0, 1}))
	expect(t, 1, missingNumber([]int{0}))
}
