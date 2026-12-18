package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, []string{"Sam", "Li", "Jo"}, reverseNames([]string{"Jo", "Li", "Sam"}))
	expect(t, []string{}, reverseNames([]string{}))
	expect(t, []string{"Jo"}, reverseNames([]string{"Jo"}))
	expect(t, []string{"Li", "Jo", "Jo"}, reverseNames([]string{"Jo", "Jo", "Li"}))
}
