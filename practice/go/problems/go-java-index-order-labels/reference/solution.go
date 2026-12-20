package exercise

func indexLabels(orderIds []int, labels []string) map[int]string {
	byID := make(map[int]string)
	for index, id := range orderIds {
		byID[id] = labels[index]
	}
	return byID
}
