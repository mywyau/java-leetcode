from collections import deque


class Solution:
    def count_routes(self, tasks: int, links: list[list[int]], start: int, finish: int) -> int:
        modulus = 1_000_000_007
        outgoing = [[] for _ in range(tasks)]
        incoming_count = [0] * tasks
        for origin, destination in links:
            outgoing[origin].append(destination)
            incoming_count[destination] += 1

        ready = deque(task for task in range(tasks) if incoming_count[task] == 0)
        ways = [0] * tasks
        ways[start] = 1
        while ready:
            task = ready.popleft()
            for next_task in outgoing[task]:
                ways[next_task] = (ways[next_task] + ways[task]) % modulus
                incoming_count[next_task] -= 1
                if incoming_count[next_task] == 0:
                    ready.append(next_task)
        return ways[finish]
