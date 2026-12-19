class Solution:
    def largest_rectangle_area(self, heights: list[int]) -> int:
        stack = []
        area = 0
        for index, height in enumerate([*heights, 0]):
            start = index
            while stack and stack[-1][1] > height:
                start, previous = stack.pop()
                area = max(area, previous * (index - start))
            stack.append((start, height))
        return area
