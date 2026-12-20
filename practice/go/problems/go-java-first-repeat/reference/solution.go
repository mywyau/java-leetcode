package exercise

func firstRepeat(words []string) string {
	seen := make(map[string]bool)
	for _, word := range words {
		if seen[word] {
			return word
		}
		seen[word] = true
	}
	return ""
}
