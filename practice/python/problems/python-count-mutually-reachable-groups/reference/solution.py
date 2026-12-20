class Solution:
    def count_mutual_groups(self, locations: int, roads: list[list[int]]) -> int:
        outgoing = [[] for _ in range(locations)]
        incoming = [[] for _ in range(locations)]
        for origin, destination in roads:
            outgoing[origin].append(destination)
            incoming[destination].append(origin)

        visited = set()
        finished = []

        def record_finish(location):
            visited.add(location)
            for next_location in outgoing[location]:
                if next_location not in visited:
                    record_finish(next_location)
            finished.append(location)

        for location in range(locations):
            if location not in visited:
                record_finish(location)

        def mark_component(location):
            visited.add(location)
            for next_location in incoming[location]:
                if next_location not in visited:
                    mark_component(next_location)

        visited.clear()
        groups = 0
        for location in reversed(finished):
            if location not in visited:
                groups += 1
                mark_component(location)
        return groups
