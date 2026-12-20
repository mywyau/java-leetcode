package exercise

func arrivingNames(events []string) []string {
	arrivals := []string{}
	for _, event := range events {
		if event == "close" {
			break
		}
		if event == "serve" {
			continue
		}
		arrivals = append(arrivals, event)
	}
	return arrivals
}
