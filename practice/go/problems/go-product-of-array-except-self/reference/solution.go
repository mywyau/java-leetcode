package exercise

func productExceptSelf(nums []int) []int {
	result := make([]int, len(nums))
	prefix := 1
	for index, value := range nums {
		result[index] = prefix
		prefix *= value
	}
	suffix := 1
	for index := len(nums) - 1; index >= 0; index-- {
		result[index] *= suffix
		suffix *= nums[index]
	}
	return result
}
