package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	flights := [][]int{{0, 1, 2}, {1, 2, 2}, {0, 2, 9}}
	expect(t, 9, findCheapestPrice(3, flights, 0, 2, 0))
	expect(t, 4, findCheapestPrice(3, flights, 0, 2, 1))
	expect(t, -1, findCheapestPrice(3, flights, 2, 0, 2))
}
