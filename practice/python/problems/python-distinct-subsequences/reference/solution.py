class Solution:
    def num_distinct(self, s: str, t: str) -> int:
        ways = [1] + [0] * len(t)
        for character in s:
            for index in range(len(t) - 1, -1, -1):
                if character == t[index]:
                    ways[index + 1] += ways[index]
        return ways[-1]
