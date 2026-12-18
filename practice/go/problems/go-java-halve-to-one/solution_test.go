package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 3, countHalvings(9))
	expect(t, 0, countHalvings(1))
	expect(t, 1, countHalvings(2))
	expect(t, 4, countHalvings(16))
	expect(t, 1, countHalvings(3))
}
