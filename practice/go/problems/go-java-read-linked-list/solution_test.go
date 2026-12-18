package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	tail := &ListNode{Val: 4}
	middle := &ListNode{Val: 7, Next: tail}
	head := &ListNode{Val: 4, Next: middle}
	expect(t, []int{4, 7, 4}, readValues(head))
	expect(t, true, head.Next == middle && middle.Next == tail && tail.Next == nil)
	expect(t, []int{}, readValues(nil))
	expect(t, []int{-2}, readValues(&ListNode{Val: -2}))
}
