package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, []int{0, 0, 1}, values(addTwoNumbers(chain(9, 9), chain(1))))
	expect(t, []int{0}, values(addTwoNumbers(chain(0), chain(0))))
}
