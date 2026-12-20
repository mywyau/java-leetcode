package exercise

func countCharacter(text string, target byte) int {
	count := 0
	for index := 0; index < len(text); index++ {
		if text[index] == target {
			count++
		}
	}
	return count
}
