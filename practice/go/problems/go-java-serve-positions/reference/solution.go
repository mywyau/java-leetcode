package exercise

func servePositions(events []string) []int {
	positions := []int{}
	for index, event := range events {
		if event == "serve" {
			positions = append(positions, index)
		}
	}
	return positions
}
