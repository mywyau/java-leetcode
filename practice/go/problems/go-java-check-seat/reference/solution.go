package exercise

func isAvailable(seats [][]byte, row, column int) bool {
	if row < 0 || row >= len(seats) {
		return false
	}
	selectedRow := seats[row]
	return column >= 0 && column < len(selectedRow) && selectedRow[column] == 'O'
}
