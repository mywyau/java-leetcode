package exercise

import "container/heap"

func smallest(values []int, k int) []int {
	queue := intHeap(append([]int{}, values...))
	heap.Init(&queue)

	result := []int{}
	for len(result) < k && queue.Len() > 0 {
		result = append(result, heap.Pop(&queue).(int))
	}
	return result
}

type intHeap []int

func (h intHeap) Len() int { return len(h) }

func (h intHeap) Less(left, right int) bool { return h[left] < h[right] }

func (h intHeap) Swap(left, right int) { h[left], h[right] = h[right], h[left] }

func (h *intHeap) Push(value any) {
	*h = append(*h, value.(int))
}

func (h *intHeap) Pop() any {
	last := len(*h) - 1
	value := (*h)[last]
	*h = (*h)[:last]
	return value
}
