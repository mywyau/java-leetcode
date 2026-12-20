package exercise

func isPalindrome(text string) bool {
	characters := []rune(text)
	return matches(characters, 0, len(characters)-1)
}

func matches(characters []rune, left, right int) bool {
	return left >= right ||
		(characters[left] == characters[right] && matches(characters, left+1, right-1))
}
