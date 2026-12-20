package exercise

func firstRepeat(readings []int) (int, bool) {
	seen := make(map[int]bool)
	for _, value := range readings {
		if seen[value] {
			return value, true
		}
		seen[value] = true
	}
	return 0, false
}
