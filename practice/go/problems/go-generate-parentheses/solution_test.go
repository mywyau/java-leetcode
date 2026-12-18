package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	anyOrder(t, []string{"(())", "()()"}, generateParenthesis(2))
	anyOrder(t, []string{"()"}, generateParenthesis(1))
}
