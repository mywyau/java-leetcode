package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, []string{"Jo", "Li"}, arrivingNames([]string{"Jo", "serve", "Li", "close", "Sam"}))
	expect(t, []string{}, arrivingNames([]string{"close", "Sam"}))
	expect(t, []string{"Li", "Li"}, arrivingNames([]string{"serve", "Li", "Li", "serve"}))
	expect(t, []string{}, arrivingNames([]string{}))
}
