package exercise

func serve(events []string) []string {
	waiting := []string{}
	served := []string{}
	for _, event := range events {
		if event != "serve" {
			waiting = append(waiting, event)
		} else if len(waiting) > 0 {
			served = append(served, waiting[0])
			waiting = waiting[1:]
		}
	}
	return served
}
