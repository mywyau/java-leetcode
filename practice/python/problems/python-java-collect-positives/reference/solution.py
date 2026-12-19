class Solution:
    def positives(self, values: list[int]) -> list[int]:
        result = []
        for value in values:
            if value > 0:
                result.append(value)
        return result
