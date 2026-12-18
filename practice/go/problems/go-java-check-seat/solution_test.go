package exercise

import "testing"

func TestSeatAvailability(t *testing.T) {
	seats := chars("OX", "O", "")
	expect(t, true, isAvailable(seats, 1, 0))
	expect(t, false, isAvailable(seats, 0, 1))
	for _, position := range [][2]int{{-1, 0}, {1, -1}, {1, 1}, {2, 0}, {3, 0}} {
		if isAvailable(seats, position[0], position[1]) {
			t.Fatalf("outside position %v must be unavailable", position)
		}
	}
	expect(t, false, isAvailable(nil, 0, 0))
}
