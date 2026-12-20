package exercise

func isPalindrome(s string) bool {
	left, right := 0, len(s)-1
	for left < right {
		first, last := lowerASCII(s[left]), lowerASCII(s[right])
		switch {
		case !isAlphanumeric(first):
			left++
		case !isAlphanumeric(last):
			right--
		default:
			if first != last {
				return false
			}
			left++
			right--
		}
	}
	return true
}

func lowerASCII(character byte) byte {
	if 'A' <= character && character <= 'Z' {
		return character + ('a' - 'A')
	}
	return character
}

func isAlphanumeric(character byte) bool {
	return 'a' <= character && character <= 'z' || '0' <= character && character <= '9'
}
