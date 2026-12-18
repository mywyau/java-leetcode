package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, true, containsDuplicate([]int{8, -1, 8}))
	expect(t, false, containsDuplicate([]int{2, 7, 3}))
}
