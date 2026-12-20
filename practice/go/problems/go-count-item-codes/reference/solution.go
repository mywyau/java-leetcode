package exercise

func countCodes(codes []string) map[string]int {
	counts := make(map[string]int)
	for _, code := range codes {
		counts[code]++
	}
	return counts
}
