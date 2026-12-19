from collections import deque


class Solution:
    def can_finish(self, num_courses: int, prerequisites: list[list[int]]) -> bool:
        dependents = [[] for _ in range(num_courses)]
        needed = [0] * num_courses
        for course, prerequisite in prerequisites:
            dependents[prerequisite].append(course)
            needed[course] += 1

        ready = deque(course for course, count in enumerate(needed) if count == 0)
        completed = 0
        while ready:
            course = ready.popleft()
            completed += 1
            for next_course in dependents[course]:
                needed[next_course] -= 1
                if needed[next_course] == 0:
                    ready.append(next_course)
        return completed == num_courses
