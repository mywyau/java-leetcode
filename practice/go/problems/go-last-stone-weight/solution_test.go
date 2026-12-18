package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 2, lastStoneWeight([]int{7, 4, 1}))
	expect(t, 0, lastStoneWeight([]int{3, 3}))
}
