package exercise

import (
	"testing"
	"time"
)

func openMerge(t *testing.T, left, right <-chan int) <-chan int {
	t.Helper()
	returned := make(chan (<-chan int), 1)
	go func() { returned <- merge(left, right) }()
	select {
	case stream := <-returned:
		if stream == nil {
			t.Fatal("merge must return a channel")
		}
		return stream
	case <-time.After(2 * time.Second):
		t.Fatal("merge must return before waiting on either input")
		return nil
	}
}

func collectMerged(t *testing.T, stream <-chan int) []int {
	t.Helper()
	deadline := time.NewTimer(2 * time.Second)
	defer deadline.Stop()
	var result []int
	for {
		select {
		case value, open := <-stream:
			if !open {
				return result
			}
			result = append(result, value)
			if len(result) > 5 {
				t.Fatal("merge forwarded more values than the inputs supplied")
			}
		case <-deadline.C:
			t.Fatal("the merged channel did not close")
		}
	}
}

func TestMergeReadsWhicheverInputIsReady(t *testing.T) {
	left := make(chan int)
	defer close(left)
	right := make(chan int, 1)
	right <- 9
	close(right)

	stream := openMerge(t, left, right)
	select {
	case value, open := <-stream:
		if !open || value != 9 {
			t.Fatalf("expected 9 from the ready right channel, got %d (channel open: %t)", value, open)
		}
	case <-time.After(2 * time.Second):
		t.Fatal("the right input was ready while the left input was waiting")
	}
}

func TestMergePreservesAllValuesAndPerInputOrder(t *testing.T) {
	left, right := make(chan int, 3), make(chan int, 2)
	for _, value := range []int{1, 1, 3} {
		left <- value
	}
	for _, value := range []int{4, 2} {
		right <- value
	}
	close(left)
	close(right)

	merged := collectMerged(t, openMerge(t, left, right))
	var fromLeft, fromRight []int
	for _, value := range merged {
		if value == 1 || value == 3 {
			fromLeft = append(fromLeft, value)
		} else {
			fromRight = append(fromRight, value)
		}
	}
	expect(t, []int{1, 1, 3}, fromLeft)
	expect(t, []int{4, 2}, fromRight)
}

func TestMergeAcceptsNilInputs(t *testing.T) {
	right := make(chan int, 1)
	right <- 7
	close(right)

	expect(t, []int{7}, collectMerged(t, openMerge(t, nil, right)))
	expect(t, []int{}, collectMerged(t, openMerge(t, nil, nil)))
}
