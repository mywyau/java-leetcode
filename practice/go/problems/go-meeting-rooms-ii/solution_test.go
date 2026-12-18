package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 2, minMeetingRooms([][]int{{1, 5}, {2, 4}, {5, 8}}))
	expect(t, 1, minMeetingRooms([][]int{{1, 2}, {2, 3}}))
}
