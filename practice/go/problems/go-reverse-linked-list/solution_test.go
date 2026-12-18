package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, []int{8, 4, 1}, values(reverseList(chain(1, 4, 8))))
	expect(t, nil, reverseList(nil))
}
