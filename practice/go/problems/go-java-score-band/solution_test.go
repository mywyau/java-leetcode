package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, "review", band(0))
	expect(t, "review", band(49))
	expect(t, "retry", band(50))
	expect(t, "retry", band(69))
	expect(t, "pass", band(70))
	expect(t, "pass", band(100))
}
