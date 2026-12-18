package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	head := chain(1, 2, 3, 4, 5)
	last := head.Next.Next.Next.Next
	reorderList(head)
	expect(t, []int{1, 5, 2, 4, 3}, values(head))
	expect(t, true, head.Next == last)
	head = chain(1, 2)
	reorderList(head)
	expect(t, []int{1, 2}, values(head))
}
