class Solution:
    def my_pow(self, x: float, n: int) -> float:
        if n < 0:
            x, n = 1 / x, -n
        result = 1.0
        while n:
            if n % 2:
                result *= x
            n //= 2
            if n:
                x *= x
        return result
