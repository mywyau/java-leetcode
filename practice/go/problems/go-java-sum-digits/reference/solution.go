package exercise

func sumDigits(number int) int {
	total := 0
	for number > 0 {
		total += number % 10
		number /= 10
	}
	return total
}
