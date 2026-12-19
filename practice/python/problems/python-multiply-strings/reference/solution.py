class Solution:
    def multiply(self, num1: str, num2: str) -> str:
        if num1 == "0" or num2 == "0":
            return "0"
        digits = [0] * (len(num1) + len(num2))
        for first, left in enumerate(reversed(num1)):
            for second, right in enumerate(reversed(num2)):
                digits[first + second] += int(left) * int(right)
        for index in range(len(digits) - 1):
            carry, digits[index] = divmod(digits[index], 10)
            digits[index + 1] += carry
        return "".join(str(digit) for digit in reversed(digits)).lstrip("0") or "0"
