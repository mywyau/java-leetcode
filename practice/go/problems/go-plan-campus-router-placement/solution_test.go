package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	t.Run("best solution balances different branches", func(t *testing.T) {
		expect(t, 15, maximumCoverageScore([]int{4, 6, 5, 7, 3}, [][]int{{0, 1}, {0, 2}, {1, 3}, {1, 4}}))
	})

	t.Run("path beats the highest individual score", func(t *testing.T) {
		expect(t, 9, maximumCoverageScore([]int{4, 6, 5}, [][]int{{0, 1}, {1, 2}}))
	})

	t.Run("one large central score", func(t *testing.T) {
		expect(t, 20, maximumCoverageScore([]int{20, 3, 5, 7}, [][]int{{0, 1}, {0, 2}, {0, 3}}))
	})

	t.Run("choose none with negative scores", func(t *testing.T) {
		expect(t, 0, maximumCoverageScore([]int{-4, -2}, [][]int{{0, 1}}))
	})

	t.Run("no buildings", func(t *testing.T) {
		expect(t, 0, maximumCoverageScore([]int{}, [][]int{}))
	})
}
