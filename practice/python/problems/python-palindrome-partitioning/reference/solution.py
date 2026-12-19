class Solution:
    def partition(self, s: str) -> list[list[str]]:
        result = []
        path = []

        def visit(start):
            if start == len(s):
                result.append(path.copy())
                return
            for end in range(start + 1, len(s) + 1):
                part = s[start:end]
                if part == part[::-1]:
                    path.append(part)
                    visit(end)
                    path.pop()

        visit(0)
        return result
