package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	t.Run("greedy first choice is worse", func(t *testing.T) {
		expect(t, 5, minimumAssignmentCost([][]int{{1, 2, 8}, {2, 10, 9}, {3, 1, 1}}))
	})

	t.Run("two workers prefer the same shift", func(t *testing.T) {
		expect(t, 6, minimumAssignmentCost([][]int{{1, 5}, {1, 6}}))
	})

	t.Run("diagonal assignment with no cost", func(t *testing.T) {
		expect(t, 0, minimumAssignmentCost([][]int{{0, 9}, {7, 0}}))
	})

	t.Run("one worker", func(t *testing.T) {
		expect(t, 4, minimumAssignmentCost([][]int{{4}}))
	})

	t.Run("no workers", func(t *testing.T) {
		expect(t, 0, minimumAssignmentCost([][]int{}))
	})
}
