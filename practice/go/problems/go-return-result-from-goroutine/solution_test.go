package exercise

import (
	"sync"
	"sync/atomic"
	"testing"
	"time"
)

func TestRunAsyncReturnsWhileWorkIsBlocked(t *testing.T) {
	gate := make(chan struct{})
	release := sync.OnceFunc(func() { close(gate) })
	defer release()

	var calls atomic.Int32
	returned := make(chan (<-chan int), 1)
	go func() {
		returned <- runAsync(func() int {
			calls.Add(1)
			<-gate
			return 42
		})
	}()

	deadline := time.NewTimer(2 * time.Second)
	defer deadline.Stop()
	var result <-chan int
	select {
	case result = <-returned:
	case <-deadline.C:
		t.Fatal("runAsync waited for the work to finish")
	}
	if result == nil || cap(result) != 1 {
		t.Fatal("expected a result channel with a one-value buffer")
	}

	release()
	select {
	case got, open := <-result:
		if !open || got != 42 {
			t.Fatalf("expected 42 from the worker, got %d (channel open: %t)", got, open)
		}
	case <-deadline.C:
		t.Fatal("the worker did not send a result")
	}
	select {
	case _, open := <-result:
		if open {
			t.Fatal("expected the channel to close after its only result")
		}
	case <-deadline.C:
		t.Fatal("the worker did not close the channel")
	}
	if got := calls.Load(); got != 1 {
		t.Fatalf("expected one call to work, got %d", got)
	}
}
