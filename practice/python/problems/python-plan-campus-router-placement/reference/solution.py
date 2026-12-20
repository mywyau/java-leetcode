class Solution:
    def maximum_coverage_score(self, scores: list[int], links: list[list[int]]) -> int:
        if not scores:
            return 0
        neighbours = [[] for _ in scores]
        for first, second in links:
            neighbours[first].append(second)
            neighbours[second].append(first)

        def visit(building, parent):
            with_router = scores[building]
            without_router = 0
            for child in neighbours[building]:
                if child == parent:
                    continue
                child_with, child_without = visit(child, building)
                with_router += child_without
                without_router += max(child_with, child_without)
            return with_router, without_router

        return max(visit(0, -1))
