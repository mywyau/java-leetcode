package exercise

import "testing"

func TestTotalTickets(t *testing.T) {
	expect(t, int64(20), totalTickets([]int{12, 0, 8}))
	expect(t, int64(8), totalTickets([]int{8}))
	expect(t, int64(0), totalTickets(nil))
	expect(t, int64(4_000_000_000), totalTickets([]int{2_000_000_000, 2_000_000_000}))
}
