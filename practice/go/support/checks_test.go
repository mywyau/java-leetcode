package exercise

import (
	"math"
	"reflect"
	"testing"
)

func chars(rows ...string) [][]byte {
	board := make([][]byte, len(rows))
	for i, row := range rows {
		board[i] = []byte(row)
	}
	return board
}

func chain(items ...int) *ListNode {
	var head *ListNode
	for i := len(items) - 1; i >= 0; i-- {
		head = &ListNode{Val: items[i], Next: head}
	}
	return head
}

func values(head *ListNode) []int {
	visited := make(map[*ListNode]bool)
	var result []int
	for node := head; node != nil; node = node.Next {
		if visited[node] {
			panic("The result contains a cycle")
		}
		visited[node] = true
		result = append(result, node.Val)
	}
	return result
}

func leaf(value int) *TreeNode {
	return &TreeNode{Val: value}
}

func tree(value int, left, right *TreeNode) *TreeNode {
	return &TreeNode{Val: value, Left: left, Right: right}
}

func treeEq(t *testing.T, want, got *TreeNode) {
	t.Helper()
	if !reflect.DeepEqual(want, got) {
		t.Fatalf("expected tree %v, got %v", treeValues(want), treeValues(got))
	}
}

func treeValues(node *TreeNode) any {
	if node == nil {
		return nil
	}
	return []any{node.Val, treeValues(node.Left), treeValues(node.Right)}
}

func expect(t *testing.T, want, got any) {
	t.Helper()
	if !equalValues(reflect.ValueOf(want), reflect.ValueOf(got)) {
		t.Fatalf("expected %v, got %v", want, got)
	}
}

func equalValues(want, got reflect.Value) bool {
	if !want.IsValid() || !got.IsValid() {
		return isNil(want) && isNil(got)
	}
	if want.Type() != got.Type() {
		return false
	}
	if want.Kind() == reflect.Slice {
		if want.Len() != got.Len() {
			return false
		}
		for i := 0; i < want.Len(); i++ {
			if !equalValues(want.Index(i), got.Index(i)) {
				return false
			}
		}
		return true
	}
	if want.Kind() == reflect.Pointer {
		return want.Pointer() == got.Pointer()
	}
	if want.Kind() == reflect.Map && want.Len() == 0 && got.Len() == 0 {
		return true
	}
	return reflect.DeepEqual(want.Interface(), got.Interface())
}

func isNil(value reflect.Value) bool {
	if !value.IsValid() {
		return true
	}
	switch value.Kind() {
	case reflect.Pointer, reflect.Interface, reflect.Slice, reflect.Map, reflect.Func, reflect.Chan:
		return value.IsNil()
	default:
		return false
	}
}

func near(t *testing.T, want, got float64) {
	t.Helper()
	if !(math.Abs(want-got) <= 1e-9*math.Max(1, math.Abs(want))) {
		t.Fatalf("expected approximately %g, got %g", want, got)
	}
}

func sameItems[T any](want, got []T, equal func(T, T) bool) bool {
	if len(want) != len(got) {
		return false
	}
	used := make([]bool, len(got))
	for _, item := range want {
		found := false
		for i, candidate := range got {
			if !used[i] && equal(item, candidate) {
				used[i] = true
				found = true
				break
			}
		}
		if !found {
			return false
		}
	}
	return true
}

func anyOrder[T any](t *testing.T, want, got []T) {
	t.Helper()
	if !sameItems(want, got, func(left, right T) bool {
		return equalValues(reflect.ValueOf(left), reflect.ValueOf(right))
	}) {
		t.Fatalf("expected %v in any order, got %v", want, got)
	}
}

func groups[T comparable](t *testing.T, want, got [][]T) {
	t.Helper()
	if !sameItems(want, got, func(left, right []T) bool {
		return sameItems(left, right, func(left, right T) bool { return left == right })
	}) {
		t.Fatalf("expected groups %v in any order, got %v", want, got)
	}
}

func hasKey[K comparable, V any](items map[K]V, key K) bool {
	_, ok := items[key]
	return ok
}
