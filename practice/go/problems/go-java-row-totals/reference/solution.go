package exercise

func rowTotals(rows [][]int) []int {
	totals := make([]int, len(rows))
	for index, row := range rows {
		for _, value := range row {
			totals[index] += value
		}
	}
	return totals
}
