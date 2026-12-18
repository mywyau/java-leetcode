package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	stack := NewMinStack()
	stack.Push(5)
	stack.Push(2)
	stack.Push(2)
	stack.Pop()
	expect(t, 2, stack.GetMin())
	stack.Pop()
	expect(t, 5, stack.Top())
	expect(t, 5, stack.GetMin())
}
