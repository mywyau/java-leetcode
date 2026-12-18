package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 3, search([]int{6, 8, 1, 3, 4}, 3))
	expect(t, -1, search([]int{6, 8, 1, 3, 4}, 2))
}
