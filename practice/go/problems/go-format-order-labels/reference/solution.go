package exercise

import "strconv"

func createLabels(orderIds []int) []string {
	labels := make([]string, len(orderIds))
	for index, id := range orderIds {
		labels[index] = "Label for " + strconv.Itoa(id)
	}
	return labels
}
