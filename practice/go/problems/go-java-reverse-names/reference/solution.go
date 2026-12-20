package exercise

func reverseNames(names []string) []string {
	reversed := make([]string, len(names))
	for index, name := range names {
		reversed[len(names)-1-index] = name
	}
	return reversed
}
