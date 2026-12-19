class Solution:
    def is_valid(self, s: str) -> bool:
        opening_for = {")": "(", "]": "[", "}": "{"}
        stack = []
        for bracket in s:
            if bracket in opening_for:
                if not stack or stack.pop() != opening_for[bracket]:
                    return False
            else:
                stack.append(bracket)
        return not stack
