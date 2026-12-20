package exercise

func countServes(events []string) int {
	count := 0
	for _, event := range events {
		if event == "serve" {
			count++
		}
	}
	return count
}
