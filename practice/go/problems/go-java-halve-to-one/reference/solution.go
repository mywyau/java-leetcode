package exercise

func countHalvings(number int) int {
	halvings := 0
	for number > 1 {
		number /= 2
		halvings++
	}
	return halvings
}
