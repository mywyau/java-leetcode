package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, []string{"Jo", "Li"}, serve([]string{"Jo", "Li", "serve", "Sam", "serve"}))
	expect(t, []string{"Jo", "Jo"}, serve([]string{"serve", "Jo", "Jo", "serve", "serve", "serve"}))
	expect(t, []string{}, serve([]string{"Li"}))
	expect(t, []string{}, serve([]string{}))
}
