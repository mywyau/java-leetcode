package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 0, count([]int{}, 2))
	expect(t, 1, count([]int{2}, 2))
	expect(t, 0, count([]int{7}, 2))
	expect(t, 3, count([]int{2, 7, 2, 2, 4}, 2))
	expect(t, 4, count([]int{0, 0, 0, 0}, 0))
	expect(t, 1, count([]int{12, 1, -2, 4, 8, 3}, -2))
	numbers := []int{7, 3, 5}
	count(numbers, 3)
	expect(t, []int{7, 3, 5}, numbers)
}
