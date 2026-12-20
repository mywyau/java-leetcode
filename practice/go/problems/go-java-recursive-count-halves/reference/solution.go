package exercise

func count(numbers []int, target int) int {
	if len(numbers) == 0 {
		return 0
	}
	if len(numbers) == 1 {
		if numbers[0] == target {
			return 1
		}
		return 0
	}
	middle := len(numbers) / 2
	return count(numbers[:middle], target) + count(numbers[middle:], target)
}
