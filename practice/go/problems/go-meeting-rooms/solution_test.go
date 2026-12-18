package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, true, canAttendMeetings([][]int{{5, 7}, {1, 5}}))
	expect(t, false, canAttendMeetings([][]int{{1, 8}, {3, 4}}))
}
