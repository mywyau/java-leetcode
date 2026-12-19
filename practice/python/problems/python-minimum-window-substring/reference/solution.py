from collections import Counter


class Solution:
    def min_window(self, s: str, t: str) -> str:
        if not t:
            return ""

        needed = Counter(t)
        missing = len(t)
        left = best_start = 0
        best_length = len(s) + 1
        for right, character in enumerate(s):
            if needed[character] > 0:
                missing -= 1
            needed[character] -= 1

            while missing == 0:
                length = right - left + 1
                if length < best_length:
                    best_start, best_length = left, length
                departing = s[left]
                needed[departing] += 1
                if needed[departing] > 0:
                    missing += 1
                left += 1

        return s[best_start:best_start + best_length] if best_length <= len(s) else ""
