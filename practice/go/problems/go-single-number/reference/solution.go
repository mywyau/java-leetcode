package exercise

func singleNumber(nums []int) int {
	single := 0
	for _, value := range nums {
		single ^= value
	}
	return single
}
