package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, int64(0), sum([]int{}))
	expect(t, int64(-6), sum([]int{-6}))
	expect(t, int64(9), sum([]int{4, -2, 7}))
	expect(t, int64(0), sum([]int{2, -2, 0}))
	expect(t, int64(4294967294), sum([]int{(2147483648 - 1), (2147483648 - 1)}))
	numbers := []int{4, -2, 7}
	sum(numbers)
	expect(t, []int{4, -2, 7}, numbers)
}
