package exercise

import "testing"

func TestBinarySearch(t *testing.T) {
	values := []int{-5, 0, 4, 9, 12}
	cases := []struct {
		nums         []int
		target, want int
	}{
		{values, 9, 3}, {values, -5, 0}, {values, 12, 4}, {values, 3, -1},
		{[]int{1, 2}, 2, 1}, {[]int{7}, 8, -1}, {[]int{7}, 7, 0},
	}
	for _, tc := range cases {
		if got := search(append([]int(nil), tc.nums...), tc.target); got != tc.want {
			t.Fatalf("search(%v, %d) = %d, want %d", tc.nums, tc.target, got, tc.want)
		}
	}
}
