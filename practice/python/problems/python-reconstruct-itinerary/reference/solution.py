from collections import defaultdict


class Solution:
    def find_itinerary(self, tickets: list[list[str]]) -> list[str]:
        routes = defaultdict(list)
        for source, destination in sorted(tickets, reverse=True):
            routes[source].append(destination)

        pending = ["JFK"]
        reverse_order = []
        while pending:
            source = pending[-1]
            if routes[source]:
                pending.append(routes[source].pop())
            else:
                reverse_order.append(pending.pop())
        return reverse_order[::-1]
