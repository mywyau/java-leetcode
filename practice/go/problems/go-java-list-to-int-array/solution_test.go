package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, []int{}, toArray([]int{}))
	expect(t, []int{0}, toArray([]int{0}))
	expect(t, []int{4, -2, 4}, toArray([]int{4, -2, 4}))
	numbers := []int{-2147483648, 8, (2147483648 - 1)}
	result := toArray(numbers)
	expect(t, []int{-2147483648, 8, (2147483648 - 1)}, result)
	result[1] = 0
	expect(t, []int{-2147483648, 8, (2147483648 - 1)}, numbers)
}
