package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	head := chain(4, 4, 2)
	expect(t, false, hasCycle(head))
	head.Next.Next.Next = head.Next
	expect(t, true, hasCycle(head))
	expect(t, false, hasCycle(nil))
}
