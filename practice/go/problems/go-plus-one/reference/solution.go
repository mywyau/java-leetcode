package exercise

func plusOne(digits []int) []int {
	result := append([]int{}, digits...)
	for index := len(result) - 1; index >= 0; index-- {
		if result[index] < 9 {
			result[index]++
			return result
		}
		result[index] = 0
	}
	return append([]int{1}, result...)
}
