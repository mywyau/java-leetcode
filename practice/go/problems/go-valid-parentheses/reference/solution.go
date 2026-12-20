package exercise

func isValid(s string) bool {
	closingFor := map[byte]byte{'(': ')', '[': ']', '{': '}'}
	expectedClosings := []byte{}
	for index := 0; index < len(s); index++ {
		character := s[index]
		if closing, isOpening := closingFor[character]; isOpening {
			expectedClosings = append(expectedClosings, closing)
			continue
		}

		last := len(expectedClosings) - 1
		if last < 0 || expectedClosings[last] != character {
			return false
		}
		expectedClosings = expectedClosings[:last]
	}
	return len(expectedClosings) == 0
}
