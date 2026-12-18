package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 4, change(5, []int{1, 2, 5}))
	expect(t, 1, change(0, []int{2}))
	expect(t, 0, change(3, []int{2}))
}
