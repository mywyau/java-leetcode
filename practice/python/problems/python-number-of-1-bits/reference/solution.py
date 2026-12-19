class Solution:
    def hamming_weight(self, n: int) -> int:
        n &= (1 << 32) - 1
        count = 0
        while n:
            n &= n - 1
            count += 1
        return count
