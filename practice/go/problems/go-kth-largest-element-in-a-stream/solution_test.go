package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	stream := NewKthLargest(2, []int{3, 5})
	expect(t, 5, stream.Add(8))
	expect(t, 5, stream.Add(1))
	expect(t, 8, stream.Add(9))
}
