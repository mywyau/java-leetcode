from random import randrange


class Solution:
    def kth_fastest(self, times: list[int], k: int) -> int:
        target = k - 1
        left, right = 0, len(times) - 1
        while left < right:
            pivot = times[randrange(left, right + 1)]
            lower, index, upper = left, left, right
            # The range between lower and index contains only values equal to pivot.
            while index <= upper:
                if times[index] < pivot:
                    times[lower], times[index] = times[index], times[lower]
                    lower += 1
                    index += 1
                elif times[index] > pivot:
                    times[index], times[upper] = times[upper], times[index]
                    upper -= 1
                else:
                    index += 1

            if target < lower:
                right = lower - 1
            elif target > upper:
                left = upper + 1
            else:
                return pivot
        return times[left]
