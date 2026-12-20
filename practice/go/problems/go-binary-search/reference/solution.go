package exercise

func search(nums []int, target int) int {
	low, high := 0, len(nums)-1
	for low <= high {
		middle := low + (high-low)/2
		value := nums[middle]
		switch {
		case value == target:
			return middle
		case value < target:
			low = middle + 1
		default:
			high = middle - 1
		}
	}
	return -1
}
