package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, []string{"JFK", "NRT", "JFK", "KUL"}, findItinerary([][]string{{"JFK", "KUL"}, {"JFK", "NRT"}, {"NRT", "JFK"}}))
	expect(t, []string{"JFK", "LAX"}, findItinerary([][]string{{"JFK", "LAX"}}))
}
