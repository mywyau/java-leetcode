from heapq import heapify, heappop, heappush


class Solution:
    def schedule_tasks(self, tasks: int, prerequisites: list[list[int]]) -> list[int]:
        dependants = [[] for _ in range(tasks)]
        remaining = [0] * tasks
        for task, prerequisite in prerequisites:
            dependants[prerequisite].append(task)
            remaining[task] += 1

        ready = [task for task in range(tasks) if remaining[task] == 0]
        heapify(ready)
        schedule = []
        while ready:
            current = heappop(ready)
            schedule.append(current)
            for task in dependants[current]:
                remaining[task] -= 1
                if remaining[task] == 0:
                    heappush(ready, task)
        return schedule if len(schedule) == tasks else []
