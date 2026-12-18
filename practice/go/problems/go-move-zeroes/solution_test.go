package exercise

import "testing"

func TestMoveZeroes(t *testing.T) {
	cases := []struct {
		nums, want []int
	}{
		{[]int{0, 3, 0, -1, 3}, []int{3, -1, 3, 0, 0}}, {[]int{2, 0, 0, 1}, []int{2, 1, 0, 0}},
		{[]int{4, -2, 1}, []int{4, -2, 1}}, {[]int{0, 0}, []int{0, 0}}, {[]int{7}, []int{7}},
	}
	for _, tc := range cases {
		moveZeroes(tc.nums)
		expect(t, tc.want, tc.nums)
	}
}
