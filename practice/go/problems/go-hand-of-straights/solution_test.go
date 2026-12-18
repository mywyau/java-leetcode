package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, true, isNStraightHand([]int{1, 2, 2, 3, 3, 4}, 3))
	expect(t, false, isNStraightHand([]int{1, 2, 4, 5}, 4))
}
