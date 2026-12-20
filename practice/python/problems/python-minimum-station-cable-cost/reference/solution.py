class Solution:
    def minimum_cable_cost(self, station_count: int, cables: list[list[int]]) -> int:
        if station_count <= 1:
            return 0

        parent = list(range(station_count))
        size = [1] * station_count

        def root(station):
            while parent[station] != station:
                parent[station] = parent[parent[station]]
                station = parent[station]
            return station

        cost = 0
        groups = station_count
        for first, second, price in sorted(cables, key=lambda cable: cable[2]):
            first_root, second_root = root(first), root(second)
            if first_root == second_root:
                continue
            if size[first_root] < size[second_root]:
                first_root, second_root = second_root, first_root
            parent[second_root] = first_root
            size[first_root] += size[second_root]
            cost += price
            groups -= 1
            if groups == 1:
                return cost
        return -1
