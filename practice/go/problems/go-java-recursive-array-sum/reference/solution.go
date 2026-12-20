package exercise

func sum(numbers []int) int64 {
	if len(numbers) == 0 {
		return 0
	}
	return int64(numbers[0]) + sum(numbers[1:])
}
