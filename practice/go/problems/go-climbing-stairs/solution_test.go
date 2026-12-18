package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 5, climbStairs(4))
	expect(t, 1, climbStairs(1))
}
