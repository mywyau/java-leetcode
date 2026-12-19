class Solution:
    def count_components(self, n: int, edges: list[list[int]]) -> int:
        neighbors = [[] for _ in range(n)]
        for first, second in edges:
            neighbors[first].append(second)
            neighbors[second].append(first)

        seen = set()
        components = 0
        for start in range(n):
            if start in seen:
                continue
            components += 1
            seen.add(start)
            pending = [start]
            while pending:
                for neighbor in neighbors[pending.pop()]:
                    if neighbor not in seen:
                        seen.add(neighbor)
                        pending.append(neighbor)
        return components
