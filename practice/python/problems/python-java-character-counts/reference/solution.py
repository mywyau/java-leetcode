class Solution:
    def frequencies(self, text: str) -> dict[str, int]:
        counts = {}
        for character in text:
            counts[character] = counts.get(character, 0) + 1
        return counts
