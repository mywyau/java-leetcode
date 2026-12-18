package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 3, swimInWater([][]int{{0, 2}, {1, 3}}))
	expect(t, 0, swimInWater([][]int{{0}}))
}
