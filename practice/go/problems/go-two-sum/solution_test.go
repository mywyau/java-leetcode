package exercise

import "testing"

func TestTwoSum(t *testing.T) {
	cases := []struct {
		nums   []int
		target int
	}{
		{[]int{3, 2, 4}, 6}, {[]int{3, 3}, 6}, {[]int{-5, 7, 0, 2}, -3}, {[]int{0, 4, 0}, 0},
	}
	for _, tc := range cases {
		indices := twoSum(append([]int(nil), tc.nums...), tc.target)
		if len(indices) != 2 {
			t.Fatalf("twoSum(%v, %d) returned %v, expected two indices", tc.nums, tc.target, indices)
		}
		i, j := indices[0], indices[1]
		if i < 0 || i >= len(tc.nums) || j < 0 || j >= len(tc.nums) || i == j || tc.nums[i]+tc.nums[j] != tc.target {
			t.Fatalf("twoSum(%v, %d) returned invalid indices %v", tc.nums, tc.target, indices)
		}
	}
}
