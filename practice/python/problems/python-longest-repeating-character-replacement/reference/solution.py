from collections import defaultdict


class Solution:
    def character_replacement(self, s: str, k: int) -> int:
        counts = defaultdict(int)
        left = most_frequent = longest = 0
        for right, character in enumerate(s):
            counts[character] += 1
            most_frequent = max(most_frequent, counts[character])
            while right - left + 1 - most_frequent > k:
                counts[s[left]] -= 1
                left += 1
            longest = max(longest, right - left + 1)
        return longest
