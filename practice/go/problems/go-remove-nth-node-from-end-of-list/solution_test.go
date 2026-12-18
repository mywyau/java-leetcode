package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, []int{2, 3}, values(removeNthFromEnd(chain(1, 2, 3), 3)))
	expect(t, []int{1, 3}, values(removeNthFromEnd(chain(1, 2, 3), 2)))
}
