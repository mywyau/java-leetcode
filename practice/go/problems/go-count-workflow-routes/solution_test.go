package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	t.Run("task IDs are not a topological order", func(t *testing.T) {
		expect(t, 3, countRoutes(6, [][]int{{4, 2}, {4, 0}, {2, 0}, {2, 5}, {0, 5}}, 4, 5))
	})

	t.Run("count shared branch once per path", func(t *testing.T) {
		expect(t, 3, countRoutes(4, [][]int{{0, 1}, {0, 2}, {1, 2}, {1, 3}, {2, 3}}, 0, 3))
	})

	t.Run("cannot reach destination", func(t *testing.T) {
		expect(t, 0, countRoutes(4, [][]int{{0, 1}, {2, 3}}, 0, 3))
	})

	t.Run("one empty path", func(t *testing.T) {
		expect(t, 1, countRoutes(2, [][]int{{0, 1}}, 1, 1))
	})

	t.Run("path count exceeds the modulus", func(t *testing.T) {
		layers := 31
		links := make([][]int, 0, 4*layers)
		for layer := 0; layer < layers; layer++ {
			start := 3 * layer
			links = append(links, []int{start, start + 1}, []int{start, start + 2},
				[]int{start + 1, start + 3}, []int{start + 2, start + 3})
		}
		expect(t, 147483634, countRoutes(3*layers+1, links, 0, 3*layers))
	})
}
