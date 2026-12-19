class Solution:
    def word_break(self, s: str, word_dict: list[str]) -> bool:
        words = set(word_dict)
        lengths = {len(word) for word in words}
        possible = [True] + [False] * len(s)
        for end in range(1, len(s) + 1):
            possible[end] = any(
                end >= length and possible[end - length] and s[end - length:end] in words
                for length in lengths
            )
        return possible[-1]
