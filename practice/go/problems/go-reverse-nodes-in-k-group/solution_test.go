package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	head := chain(2, 4, 6, 8, 9)
	second := head.Next
	result := reverseKGroup(head, 2)
	expect(t, true, result == second)
	expect(t, []int{4, 2, 8, 6, 9}, values(result))
	expect(t, []int{1}, values(reverseKGroup(chain(1), 1)))
}
