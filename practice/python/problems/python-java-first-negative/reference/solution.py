class Solution:
    def first_negative(self, values: list[int]) -> int:
        for index, value in enumerate(values):
            if value < 0:
                return index
        return -1
