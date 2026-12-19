class Solution:
    def search_matrix(self, matrix: list[list[int]], target: int) -> bool:
        if not matrix or not matrix[0]:
            return False
        columns = len(matrix[0])
        left, right = 0, len(matrix) * columns - 1
        while left <= right:
            mid = (left + right) // 2
            row, column = divmod(mid, columns)
            value = matrix[row][column]
            if value == target:
                return True
            if value < target:
                left = mid + 1
            else:
                right = mid - 1
        return False
