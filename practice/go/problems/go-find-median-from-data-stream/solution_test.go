package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	stream := NewMedianFinder()
	stream.AddNum(-2)
	stream.AddNum(4)
	expect(t, float64(1.0), stream.FindMedian())
	stream.AddNum(3)
	expect(t, float64(3.0), stream.FindMedian())
}
