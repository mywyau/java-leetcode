package exercise

import "testing"

func TestFirstRepeatedReading(t *testing.T) {
	cases := []struct {
		readings []int
		want     int
		found    bool
	}{
		{[]int{8, 3, 3, 8}, 3, true}, {[]int{-2, 0, -2, 0}, -2, true}, {[]int{0, 0}, 0, true},
		{[]int{4, 2, 1}, 0, false}, {nil, 0, false},
	}
	for _, tc := range cases {
		got, found := firstRepeat(tc.readings)
		if got != tc.want || found != tc.found {
			t.Fatalf("firstRepeat(%v) = (%d, %t), want (%d, %t)", tc.readings, got, found, tc.want, tc.found)
		}
	}
}
