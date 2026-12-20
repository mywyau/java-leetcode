package exercise

func isAnagram(s, t string) bool {
	if len(s) != len(t) {
		return false
	}
	var balance [26]int
	for index := 0; index < len(s); index++ {
		balance[s[index]-'a']++
		balance[t[index]-'a']--
	}
	for _, count := range balance {
		if count != 0 {
			return false
		}
	}
	return true
}
