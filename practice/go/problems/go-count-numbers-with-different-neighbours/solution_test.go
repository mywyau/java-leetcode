package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	t.Run("zero is excluded", func(t *testing.T) {
		expect(t, 0, countDistinctNeighbours(0))
	})

	t.Run("all single digits count", func(t *testing.T) {
		expect(t, 9, countDistinctNeighbours(9))
	})

	t.Run("a repeated pair", func(t *testing.T) {
		expect(t, 19, countDistinctNeighbours(20))
	})

	t.Run("leading zeroes do not count as a pair", func(t *testing.T) {
		expect(t, 90, countDistinctNeighbours(100))
	})

	t.Run("internal zero is allowed", func(t *testing.T) {
		expect(t, 91, countDistinctNeighbours(101))
	})

	t.Run("an exact power of ten", func(t *testing.T) {
		expect(t, 819, countDistinctNeighbours(1000))
	})

	t.Run("large limit", func(t *testing.T) {
		expect(t, 435848049, countDistinctNeighbours(1000000000))
	})
}
