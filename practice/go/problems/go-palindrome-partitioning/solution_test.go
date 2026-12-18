package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	anyOrder(t, [][]string{{"a", "a", "b"}, {"aa", "b"}}, partition("aab"))
	anyOrder(t, [][]string{{"z"}}, partition("z"))
}
