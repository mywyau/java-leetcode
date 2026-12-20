package exercise

func countDigits(number int) int {
	digits := 1
	for number >= 10 {
		number /= 10
		digits++
	}
	return digits
}
