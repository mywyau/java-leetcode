package exercise

func subsets(nums []int) [][]int {
	result := [][]int{}
	path := []int{}
	var collect func(int)
	collect = func(start int) {
		result = append(result, append([]int{}, path...))
		for index := start; index < len(nums); index++ {
			path = append(path, nums[index])
			collect(index + 1)
			path = path[:len(path)-1]
		}
	}
	collect(0)
	return result
}
