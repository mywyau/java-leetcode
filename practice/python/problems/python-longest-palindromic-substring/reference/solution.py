class Solution:
    def longest_palindrome(self, s: str) -> str:
        start = end = 0
        for center in range(len(s)):
            for left, right in ((center, center), (center, center + 1)):
                while left >= 0 and right < len(s) and s[left] == s[right]:
                    if right - left + 1 > end - start:
                        start, end = left, right + 1
                    left -= 1
                    right += 1
        return s[start:end]
