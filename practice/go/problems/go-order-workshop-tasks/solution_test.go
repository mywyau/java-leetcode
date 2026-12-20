package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	t.Run("newly available tasks change the order", func(t *testing.T) {
		expect(t, []int{2, 3, 1, 0}, scheduleTasks(4, [][]int{{0, 1}, {1, 3}}))
	})

	t.Run("task with two prerequisites", func(t *testing.T) {
		expect(t, []int{0, 1, 2, 3, 4}, scheduleTasks(5, [][]int{{2, 0}, {2, 1}, {3, 1}}))
	})

	t.Run("cycle with an independent task", func(t *testing.T) {
		expect(t, []int{}, scheduleTasks(3, [][]int{{0, 1}, {1, 0}}))
	})

	t.Run("no prerequisites", func(t *testing.T) {
		expect(t, []int{0, 1, 2}, scheduleTasks(3, [][]int{}))
	})

	t.Run("no tasks", func(t *testing.T) {
		expect(t, []int{}, scheduleTasks(0, [][]int{}))
	})
}
