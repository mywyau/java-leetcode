class Solution:
    def is_palindrome(self, text: str) -> bool:
        def equal_from(left, right):
            if left >= right:
                return True
            return text[left] == text[right] and equal_from(left + 1, right - 1)

        return equal_from(0, len(text) - 1)
