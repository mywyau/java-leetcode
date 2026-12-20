package exercise

func countPaths(rows, columns int) int {
	if rows == 1 || columns == 1 {
		return 1
	}
	return countPaths(rows-1, columns) + countPaths(rows, columns-1)
}
