package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, []int{1, 2, 2, 3}, values(mergeTwoLists(chain(2, 3), chain(1, 2))))
	expect(t, []int{4}, values(mergeTwoLists(nil, chain(4))))
}
