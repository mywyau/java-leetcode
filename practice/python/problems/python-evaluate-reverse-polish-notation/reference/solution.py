class Solution:
    def eval_rpn(self, tokens: list[str]) -> int:
        stack = []
        for token in tokens:
            if token not in {"+", "-", "*", "/"}:
                stack.append(int(token))
                continue
            right, left = stack.pop(), stack.pop()
            if token == "+":
                value = left + right
            elif token == "-":
                value = left - right
            elif token == "*":
                value = left * right
            else:
                magnitude = abs(left) // abs(right)
                value = -magnitude if (left < 0) != (right < 0) else magnitude
            stack.append(value)
        return stack[-1]
