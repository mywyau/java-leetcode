package exercise

import "testing"

func TestValidParentheses(t *testing.T) {
	cases := []struct {
		brackets string
		want     bool
	}{
		{"([]){}", true}, {"([)]", false}, {")", false}, {"(()", false}, {"(]", false}, {"()[]{}", true},
	}
	for _, tc := range cases {
		if got := isValid(tc.brackets); got != tc.want {
			t.Fatalf("isValid(%q) = %t, want %t", tc.brackets, got, tc.want)
		}
	}
}
