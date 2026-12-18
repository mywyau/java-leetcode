package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	anyOrder(t, []int{4, 7}, topKFrequent([]int{4, 1, 7, 4, 7, 4}, 2))
	anyOrder(t, []int{-3}, topKFrequent([]int{-3}, 1))
}
