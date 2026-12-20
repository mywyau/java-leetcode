package exercise

func uniquePaths(m, n int) int {
	paths := make([]int, n)
	for column := range paths {
		paths[column] = 1
	}
	for row := 1; row < m; row++ {
		for column := 1; column < n; column++ {
			// Add the paths from the left to the paths from above.
			paths[column] += paths[column-1]
		}
	}
	return paths[n-1]
}
