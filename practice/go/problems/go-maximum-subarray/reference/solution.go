package exercise

func maxSubArray(nums []int) int {
	bestEndingHere, bestOverall := nums[0], nums[0]
	for _, value := range nums[1:] {
		bestEndingHere = max(value, bestEndingHere+value)
		bestOverall = max(bestOverall, bestEndingHere)
	}
	return bestOverall
}
