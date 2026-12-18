package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	first := &RandomNode{Val: 4}
	first.Next = &RandomNode{Val: 8}
	first.Random = first.Next
	first.Next.Random = first.Next
	copy := copyRandomList(first)
	expect(t, true, copy != first && copy.Next != first.Next)
	expect(t, 4, copy.Val)
	expect(t, 8, copy.Next.Val)
	expect(t, true, copy.Random == copy.Next && copy.Next.Random == copy.Next)
	expect(t, nil, copy.Next.Next)
	expect(t, nil, copyRandomList(nil))
}
