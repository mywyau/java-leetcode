package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	cache := NewLRUCache(2)
	cache.Put(1, 5)
	cache.Put(2, 6)
	expect(t, 5, cache.Get(1))
	cache.Put(3, 7)
	expect(t, -1, cache.Get(2))
	cache.Put(1, 8)
	expect(t, 8, cache.Get(1))
	expect(t, 7, cache.Get(3))
}
