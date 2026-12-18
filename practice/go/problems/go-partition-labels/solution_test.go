package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, []int{3, 1, 2}, partitionLabels("abacdd"))
	expect(t, []int{4}, partitionLabels("abba"))
}
