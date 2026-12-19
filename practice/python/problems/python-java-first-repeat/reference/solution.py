class Solution:
    def first_repeat(self, words: list[str]) -> str:
        seen = set()
        for word in words:
            if word in seen:
                return word
            seen.add(word)
        return ""
