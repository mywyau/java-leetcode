class Solution:
    def count_character(self, text: str, target: str) -> int:
        count = 0
        for character in text:
            if character == target:
                count += 1
        return count
