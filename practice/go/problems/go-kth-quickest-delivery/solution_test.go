package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	t.Run("duplicates count separately", func(t *testing.T) {
		expect(t, 5, kthFastest([]int{8, 3, 5, 3, 9}, 3))
	})

	t.Run("tied fastest times", func(t *testing.T) {
		expect(t, 0, kthFastest([]int{4, 0, 7, 0}, 2))
	})

	t.Run("last rank", func(t *testing.T) {
		expect(t, 9, kthFastest([]int{3, 2, 1, 9}, 4))
	})

	t.Run("one time", func(t *testing.T) {
		expect(t, 6, kthFastest([]int{6}, 1))
	})

	t.Run("all times equal", func(t *testing.T) {
		expect(t, 4, kthFastest([]int{4, 4, 4, 4}, 3))
	})
}
