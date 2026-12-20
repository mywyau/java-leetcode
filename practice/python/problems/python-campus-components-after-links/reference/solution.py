class Solution:
    def components_after_links(self, buildings: int, links: list[list[int]]) -> list[int]:
        parent = list(range(buildings))
        size = [1] * buildings

        def root(building):
            while building != parent[building]:
                parent[building] = parent[parent[building]]
                building = parent[building]
            return building

        groups = buildings
        result = []
        for first, second in links:
            first_root = root(first)
            second_root = root(second)
            if first_root != second_root:
                if size[first_root] < size[second_root]:
                    first_root, second_root = second_root, first_root
                parent[second_root] = first_root
                size[first_root] += size[second_root]
                groups -= 1
            result.append(groups)
        return result
