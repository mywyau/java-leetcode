package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, []int{2, 1, 0, 0}, dailyTemperatures([]int{30, 30, 35, 20}))
	expect(t, []int{0}, dailyTemperatures([]int{50}))
}
