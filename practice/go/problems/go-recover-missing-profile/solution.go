package exercise

import "errors"

var ErrProfileNotFound = errors.New("profile not found")

type ProfileStore interface {
	Lookup(userID string) (string, error)
}

func displayName(store ProfileStore, userID string) (string, error) {
	panic("Write your solution here")
}
