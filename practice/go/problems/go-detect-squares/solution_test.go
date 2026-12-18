package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	points := NewDetectSquares()
	points.Add([]int{0, 1})
	points.Add([]int{1, 0})
	points.Add([]int{1, 1})
	expect(t, 1, points.Count([]int{0, 0}))
	points.Add([]int{1, 0})
	expect(t, 2, points.Count([]int{0, 0}))
	expect(t, 0, points.Count([]int{3, 3}))
}
