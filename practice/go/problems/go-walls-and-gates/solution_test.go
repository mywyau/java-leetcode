package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	inf := (2147483648 - 1)
	rooms := [][]int{{0, inf, -1, inf}, {inf, inf, -1, inf}}
	wallsAndGates(rooms)
	expect(t, [][]int{{0, 1, -1, inf}, {1, 2, -1, inf}}, rooms)
}
