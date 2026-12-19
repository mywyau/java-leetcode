class Solution:
    def sum(self, numbers: list[int]) -> int:
        def add_from(index):
            if index == len(numbers):
                return 0
            return numbers[index] + add_from(index + 1)

        return add_from(0)
