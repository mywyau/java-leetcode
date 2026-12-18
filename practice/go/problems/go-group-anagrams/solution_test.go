package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	groups(t, [][]string{{"arc", "car", "arc"}, {"tea"}}, groupAnagrams([]string{"arc", "tea", "car", "arc"}))
	groups(t, [][]string{{""}}, groupAnagrams([]string{""}))
}
