package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 2, countServes([]string{"Jo", "serve", "serve", "Li"}))
	expect(t, 0, countServes([]string{}))
	expect(t, 0, countServes([]string{"Sam", "Jo"}))
	expect(t, 1, countServes([]string{"serve"}))
}
