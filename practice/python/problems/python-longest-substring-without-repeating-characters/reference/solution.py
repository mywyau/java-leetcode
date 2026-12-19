class Solution:
    def length_of_longest_substring(self, s: str) -> int:
        previous = {}
        left = longest = 0
        for right, character in enumerate(s):
            left = max(left, previous.get(character, -1) + 1)
            previous[character] = right
            longest = max(longest, right - left + 1)
        return longest
