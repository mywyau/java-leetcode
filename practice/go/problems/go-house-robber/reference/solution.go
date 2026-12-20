package exercise

func rob(nums []int) int {
	twoBack, oneBack := 0, 0
	for _, amount := range nums {
		twoBack, oneBack = oneBack, max(oneBack, twoBack+amount)
	}
	return oneBack
}
