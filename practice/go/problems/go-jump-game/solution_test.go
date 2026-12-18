package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, true, canJump([]int{2, 0, 1, 0}))
	expect(t, false, canJump([]int{1, 0, 1}))
}
