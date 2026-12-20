package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	t.Run("duplicates and zero mask", func(t *testing.T) {
		expect(t, []int{1, 2, 4, 4, 7, 2}, countCompatibleProfiles([]int{0, 1, 3, 3, 4, 5, 8}, []int{0, 1, 3, 5, 15, 8}))
	})

	t.Run("sixteenth bit and repeated query", func(t *testing.T) {
		expect(t, []int{2, 5, 2, 5},
			countCompatibleProfiles([]int{0, 32768, 32769, 1, 1}, []int{32768, 32769, 32768, 65535}))
	})

	t.Run("no profiles", func(t *testing.T) {
		expect(t, []int{0, 0, 0}, countCompatibleProfiles([]int{}, []int{0, 1, 4}))
	})

	t.Run("absent required interests", func(t *testing.T) {
		expect(t, []int{0, 0}, countCompatibleProfiles([]int{2, 6}, []int{4, 0}))
	})

	t.Run("no queries", func(t *testing.T) {
		expect(t, []int{}, countCompatibleProfiles([]int{1, 2}, []int{}))
	})
}
