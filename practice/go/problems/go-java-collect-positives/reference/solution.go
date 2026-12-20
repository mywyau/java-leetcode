package exercise

func positives(values []int) []int {
	result := []int{}
	for _, value := range values {
		if value > 0 {
			result = append(result, value)
		}
	}
	return result
}
