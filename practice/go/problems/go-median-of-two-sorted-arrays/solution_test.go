package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, float64(2.5), findMedianSortedArrays([]int{1, 4}, []int{2, 3}))
	expect(t, float64(7.0), findMedianSortedArrays([]int{}, []int{7}))
}
