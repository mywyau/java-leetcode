package exercise

func longestCommonSubsequence(text1, text2 string) int {
	best := make([][]int, len(text1)+1)
	for index := range best {
		best[index] = make([]int, len(text2)+1)
	}
	for left := 1; left <= len(text1); left++ {
		for right := 1; right <= len(text2); right++ {
			if text1[left-1] == text2[right-1] {
				best[left][right] = 1 + best[left-1][right-1]
			} else {
				best[left][right] = max(best[left-1][right], best[left][right-1])
			}
		}
	}
	return best[len(text1)][len(text2)]
}
