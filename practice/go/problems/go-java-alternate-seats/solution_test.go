package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 12, sumAlternateSeats([]int{3, 9, 4, 8, 5}))
	expect(t, 0, sumAlternateSeats([]int{}))
	expect(t, -4, sumAlternateSeats([]int{-4}))
	expect(t, 1, sumAlternateSeats([]int{3, 100, -2, 90}))
}
