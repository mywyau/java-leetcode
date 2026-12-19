class Solution:
    def find_redundant_connection(self, edges: list[list[int]]) -> list[int]:
        parent = list(range(len(edges) + 1))
        size = [1] * len(parent)

        def root(node):
            while node != parent[node]:
                parent[node] = parent[parent[node]]
                node = parent[node]
            return node

        for first, second in edges:
            left, right = root(first), root(second)
            if left == right:
                return [first, second]
            if size[left] < size[right]:
                left, right = right, left
            parent[right] = left
            size[left] += size[right]
        return []
