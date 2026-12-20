class Solution:
    def kth_managers(self, parents: list[int], queries: list[list[int]]) -> list[int]:
        ancestors = [parents]
        for _ in range(1, len(parents).bit_length()):
            previous = ancestors[-1]
            ancestors.append([previous[manager] if manager != -1 else -1 for manager in previous])

        result = []
        for employee, steps in queries:
            if steps >= len(parents):
                result.append(-1)
                continue
            level = 0
            while steps and employee != -1:
                if steps & 1:
                    employee = ancestors[level][employee]
                steps >>= 1
                level += 1
            result.append(employee)
        return result
