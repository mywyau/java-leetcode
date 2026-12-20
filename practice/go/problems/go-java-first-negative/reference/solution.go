package exercise

func firstNegative(values []int) int {
	for index, value := range values {
		if value < 0 {
			return index
		}
	}
	return -1
}
