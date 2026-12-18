package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 6, minCostConnectPoints([][]int{{0, 0}, {2, 0}, {2, 4}}))
	expect(t, 0, minCostConnectPoints([][]int{{-1, 3}}))
}
