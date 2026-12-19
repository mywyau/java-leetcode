package exercise

import (
	"context"
	"errors"
	"testing"
	"time"
)

func TestPublishSendsValuesInOrderAndCloses(t *testing.T) {
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()
	out := make(chan int)
	done := make(chan error, 1)
	go func() { done <- publish(ctx, []int{3, 3, 1}, out) }()
	deadline := time.NewTimer(2 * time.Second)
	defer deadline.Stop()

	for _, want := range []int{3, 3, 1} {
		select {
		case got, open := <-out:
			if !open || got != want {
				t.Fatalf("expected %d, got %d (channel open: %t)", want, got, open)
			}
		case <-deadline.C:
			t.Fatal("the publisher did not send all values")
		}
	}
	select {
	case _, open := <-out:
		if open {
			t.Fatal("the publisher sent an extra value")
		}
	case <-deadline.C:
		t.Fatal("the publisher did not close the output")
	}
	select {
	case err := <-done:
		if err != nil {
			t.Fatalf("successful publish returned %v", err)
		}
	case <-deadline.C:
		t.Fatal("the publisher did not return")
	}
}

func TestCancellationUnblocksThePublisher(t *testing.T) {
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()
	out := make(chan int)
	done := make(chan error, 1)
	go func() { done <- publish(ctx, []int{1, 2}, out) }()
	deadline := time.NewTimer(2 * time.Second)
	defer deadline.Stop()

	select {
	case got, open := <-out:
		if !open || got != 1 {
			t.Fatalf("expected the first value 1, got %d (channel open: %t)", got, open)
		}
	case <-deadline.C:
		t.Fatal("the publisher did not send the first value")
	}

	cancel()
	select {
	case err := <-done:
		if !errors.Is(err, context.Canceled) {
			t.Fatalf("expected the context cancellation error, got %v", err)
		}
	case <-deadline.C:
		t.Fatal("cancellation must unblock a send even when no receiver is reading")
	}
	select {
	case _, open := <-out:
		if open {
			t.Fatal("the publisher sent another value after cancellation")
		}
	default:
		t.Fatal("the publisher returned without closing the output")
	}
}
