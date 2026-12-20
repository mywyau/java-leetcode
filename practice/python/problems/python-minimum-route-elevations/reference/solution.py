class Solution:
    def range_minimums(self, elevations: list[int], ranges: list[list[int]]) -> list[int]:
        minima = [elevations]
        half = 1
        while 2 * half <= len(elevations):
            previous = minima[-1]
            minima.append([
                min(previous[index], previous[index + half])
                for index in range(len(elevations) - 2 * half + 1)
            ])
            half *= 2

        result = []
        for left, right in ranges:
            level = (right - left + 1).bit_length() - 1
            length = 1 << level
            window_minima = minima[level]
            result.append(min(window_minima[left], window_minima[right - length + 1]))
        return result
