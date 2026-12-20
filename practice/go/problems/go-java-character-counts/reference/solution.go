package exercise

func frequencies(text string) map[byte]int {
	counts := make(map[byte]int)
	for index := 0; index < len(text); index++ {
		counts[text[index]]++
	}
	return counts
}
