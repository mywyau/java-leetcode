package exercise

func band(score int) string {
	switch {
	case score >= 70:
		return "pass"
	case score >= 50:
		return "retry"
	default:
		return "review"
	}
}
