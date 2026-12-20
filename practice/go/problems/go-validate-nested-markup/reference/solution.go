package exercise

import "strings"

func hasValidNesting(tokens []string) bool {
	opened := []string{}
	for _, token := range tokens {
		if strings.HasPrefix(token, "</") {
			last := len(opened) - 1
			if last < 0 || opened[last] != token[2:len(token)-1] {
				return false
			}
			opened = opened[:last]
		} else {
			opened = append(opened, token[1:len(token)-1])
		}
	}
	return len(opened) == 0
}
