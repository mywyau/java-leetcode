package exercise

func sumAlternateSeats(points []int) int {
	total := 0
	for index := 0; index < len(points); index += 2 {
		total += points[index]
	}
	return total
}
