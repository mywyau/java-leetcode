package exercise

func numIslands(grid [][]byte) int {
	type cell struct{ row, column int }
	visited := make([][]bool, len(grid))
	for row := range grid {
		visited[row] = make([]bool, len(grid[row]))
	}
	var stack []cell
	visit := func(row, column int) {
		if row >= 0 && row < len(grid) && column >= 0 && column < len(grid[row]) &&
			grid[row][column] == '1' && !visited[row][column] {
			visited[row][column] = true
			stack = append(stack, cell{row, column})
		}
	}

	islands := 0
	for row, cells := range grid {
		for column, value := range cells {
			if value != '1' || visited[row][column] {
				continue
			}
			islands++
			visit(row, column)
			for len(stack) > 0 {
				last := len(stack) - 1
				current := stack[last]
				stack = stack[:last]
				visit(current.row-1, current.column)
				visit(current.row+1, current.column)
				visit(current.row, current.column-1)
				visit(current.row, current.column+1)
			}
		}
	}
	return islands
}
