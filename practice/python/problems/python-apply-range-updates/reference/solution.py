class Solution:
    def apply_updates(self, size: int, updates: list[list[int]]) -> list[int]:
        difference = [0] * (size + 1)
        for left, right, delta in updates:
            difference[left] += delta
            difference[right + 1] -= delta

        result = []
        running = 0
        for index in range(size):
            running += difference[index]
            result.append(running)
        return result
