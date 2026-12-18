package exercise

import "testing"

func TestPreservesOrderAndDuplicates(t *testing.T) {
	ids := []int{7, 2, 7, 0}
	expect(t, []string{"Label for 7", "Label for 2", "Label for 7", "Label for 0"}, createLabels(ids))
	expect(t, []int{7, 2, 7, 0}, ids)
}

func TestHandlesAnEmptyList(t *testing.T) {
	expect(t, []string{}, createLabels([]int{}))
}
