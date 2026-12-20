package exercise

func twoSum(nums []int, target int) []int {
	indexByValue := make(map[int]int)
	for index, value := range nums {
		if partner, found := indexByValue[target-value]; found {
			return []int{partner, index}
		}
		indexByValue[value] = index
	}
	panic("no pair adds up to the target")
}
