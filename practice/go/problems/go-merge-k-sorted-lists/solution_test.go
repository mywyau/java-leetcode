package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, []int{-1, 1, 2, 5}, values(mergeKLists([]*ListNode{chain(1, 5), nil, chain(-1, 2)})))
	expect(t, nil, mergeKLists([]*ListNode{}))
}
