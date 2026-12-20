package exercise

func toArray(numbers []int) []int {
	result := make([]int, len(numbers))
	copy(result, numbers)
	return result
}
