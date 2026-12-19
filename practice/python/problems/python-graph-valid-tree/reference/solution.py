class Solution:
    def valid_tree(self, n: int, edges: list[list[int]]) -> bool:
        if n == 0 or len(edges) != n - 1:
            return False
        neighbors = [[] for _ in range(n)]
        for first, second in edges:
            neighbors[first].append(second)
            neighbors[second].append(first)

        seen = {0}
        pending = [0]
        while pending:
            for neighbor in neighbors[pending.pop()]:
                if neighbor not in seen:
                    seen.add(neighbor)
                    pending.append(neighbor)
        return len(seen) == n
