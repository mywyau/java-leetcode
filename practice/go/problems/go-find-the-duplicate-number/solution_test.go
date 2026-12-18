package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	nums := []int{3, 1, 3, 4, 2}
	expect(t, 3, findDuplicate(nums))
	expect(t, []int{3, 1, 3, 4, 2}, nums)
	expect(t, 1, findDuplicate([]int{1, 1}))
}
