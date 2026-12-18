package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, []int{1, 2}, servePositions([]string{"Jo", "serve", "serve", "Li"}))
	expect(t, []int{0, 2}, servePositions([]string{"serve", "Jo", "serve"}))
	expect(t, []int{}, servePositions([]string{}))
	expect(t, []int{}, servePositions([]string{"Jo"}))
}
