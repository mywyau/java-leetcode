package exercise

import "strings"

func applyEdits(commands []string) string {
	edits := []string{}
	for _, command := range commands {
		if command != "undo" {
			edits = append(edits, command)
		} else if len(edits) > 0 {
			edits = edits[:len(edits)-1]
		}
	}
	return strings.Join(edits, "")
}
