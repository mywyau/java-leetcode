package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 3, minDistance("kitten", "sitting"))
	expect(t, 3, minDistance("", "abc"))
}
