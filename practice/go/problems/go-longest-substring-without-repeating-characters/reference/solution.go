package exercise

func lengthOfLongestSubstring(s string) int {
	lastSeen := make(map[rune]int)
	left, right, longest := 0, 0, 0
	for _, character := range s {
		if previous, found := lastSeen[character]; found {
			left = max(left, previous+1)
		}
		lastSeen[character] = right
		longest = max(longest, right-left+1)
		right++
	}
	return longest
}
