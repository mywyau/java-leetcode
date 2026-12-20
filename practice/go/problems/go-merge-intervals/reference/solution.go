package exercise

import "sort"

func merge(intervals [][]int) [][]int {
	sorted := append([][]int{}, intervals...)
	sort.Slice(sorted, func(left, right int) bool {
		return sorted[left][0] < sorted[right][0]
	})
	merged := [][]int{}
	for _, interval := range sorted {
		last := len(merged) - 1
		if last < 0 || merged[last][1] < interval[0] {
			merged = append(merged, append([]int{}, interval...))
		} else {
			merged[last][1] = max(merged[last][1], interval[1])
		}
	}
	return merged
}
