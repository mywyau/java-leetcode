package exercise

import (
	"errors"
	"fmt"
	"testing"
)

type lookupFunc func(string) (string, error)

func (lookup lookupFunc) Lookup(id string) (string, error) { return lookup(id) }

func TestDisplayNameReturnsTheStoreResult(t *testing.T) {
	calls := 0
	store := lookupFunc(func(id string) (string, error) {
		calls++
		expect(t, "ari-42", id)
		return "Ari", nil
	})
	name, err := displayName(store, "ari-42")
	expect(t, "Ari", name)
	expect(t, nil, err)
	expect(t, 1, calls)
}

func TestMissingProfileUsesGuest(t *testing.T) {
	missing := lookupFunc(func(id string) (string, error) {
		return "", fmt.Errorf("lookup %s: %w", id, ErrProfileNotFound)
	})
	name, err := displayName(missing, "missing")
	expect(t, "Guest", name)
	expect(t, nil, err)
}

func TestOtherFailuresPropagate(t *testing.T) {
	offline := errors.New("store offline")
	store := lookupFunc(func(string) (string, error) { return "", offline })
	_, err := displayName(store, "ari-42")
	if err != offline {
		t.Fatalf("expected the original store error, got %v", err)
	}
}
