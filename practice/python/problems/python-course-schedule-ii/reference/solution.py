from collections import deque


class Solution:
    def find_order(self, num_courses: int, prerequisites: list[list[int]]) -> list[int]:
        dependents = [[] for _ in range(num_courses)]
        needed = [0] * num_courses
        for course, prerequisite in prerequisites:
            dependents[prerequisite].append(course)
            needed[course] += 1

        ready = deque(course for course, count in enumerate(needed) if count == 0)
        order = []
        while ready:
            course = ready.popleft()
            order.append(course)
            for next_course in dependents[course]:
                needed[next_course] -= 1
                if needed[next_course] == 0:
                    ready.append(next_course)
        return order if len(order) == num_courses else []
