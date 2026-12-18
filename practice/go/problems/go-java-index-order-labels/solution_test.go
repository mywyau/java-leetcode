package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, map[int]string{}, indexLabels([]int{}, []string{}))
	expect(t, map[int]string{3: "Packed"}, indexLabels([]int{3}, []string{"Packed"}))
	expect(t, map[int]string{17: "Ready", 42: "Packed"}, indexLabels([]int{42, 17, 42}, []string{"Draft", "Ready", "Packed"}))
	labels := indexLabels([]int{4, 8}, []string{"Ready", "Ready"})
	expect(t, "Ready", labels[4])
	expect(t, "Ready", labels[8])
	expect(t, false, hasKey(labels, 5))
}
