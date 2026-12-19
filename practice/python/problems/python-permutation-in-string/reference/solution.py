from collections import Counter


class Solution:
    def check_inclusion(self, s1: str, s2: str) -> bool:
        width = len(s1)
        if width > len(s2):
            return False

        target = Counter(s1)
        window = Counter(s2[:width])
        if window == target:
            return True
        for right in range(width, len(s2)):
            window[s2[right]] += 1
            window[s2[right - width]] -= 1
            if window == target:
                return True
        return False
