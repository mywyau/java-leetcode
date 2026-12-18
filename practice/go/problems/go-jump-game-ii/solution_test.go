package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 2, jump([]int{2, 3, 0, 1, 4}))
	expect(t, 0, jump([]int{0}))
}
