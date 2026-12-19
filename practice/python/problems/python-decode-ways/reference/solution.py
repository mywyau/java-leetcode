class Solution:
    def num_decodings(self, s: str) -> int:
        if not s:
            return 0
        previous, current = 1, int(s[0] != "0")
        for index in range(1, len(s)):
            single = current if s[index] != "0" else 0
            pair = previous if "10" <= s[index - 1:index + 1] <= "26" else 0
            previous, current = current, single + pair
        return current
