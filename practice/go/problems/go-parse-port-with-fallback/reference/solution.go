package exercise

import (
	"strconv"
	"strings"
)

func parsePort(text string, fallback int) int {
	digits := strings.Trim(text, " \t\r\n\v\f")
	for _, character := range digits {
		if character < '0' || character > '9' {
			return fallback
		}
	}

	port, err := strconv.Atoi(digits)
	if err != nil || port < 1 || port > 65535 {
		return fallback
	}
	return port
}
