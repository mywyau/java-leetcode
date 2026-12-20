package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	t.Run("cycles linked one way and isolated nodes", func(t *testing.T) {
		expect(t, 4, countMutualGroups(7, [][]int{{0, 1}, {1, 2}, {2, 0}, {2, 3}, {3, 4}, {4, 3}, {4, 5}, {5, 5}}))
	})

	t.Run("single large cycle", func(t *testing.T) {
		expect(t, 1, countMutualGroups(4, [][]int{{0, 1}, {1, 2}, {2, 3}, {3, 0}}))
	})

	t.Run("acyclic chain", func(t *testing.T) {
		expect(t, 3, countMutualGroups(3, [][]int{{0, 1}, {1, 2}}))
	})

	t.Run("empty graph", func(t *testing.T) {
		expect(t, 0, countMutualGroups(0, [][]int{}))
	})
}
