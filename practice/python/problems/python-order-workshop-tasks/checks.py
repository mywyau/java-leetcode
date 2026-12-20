from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_newly_available_tasks_change_the_order(self):
        self.expect([2, 3, 1, 0], Solution().schedule_tasks(4, [[0, 1], [1, 3]]))

    def test_task_with_two_prerequisites(self):
        self.expect([0, 1, 2, 3, 4], Solution().schedule_tasks(5, [[2, 0], [2, 1], [3, 1]]))

    def test_cycle_with_an_independent_task(self):
        self.expect([], Solution().schedule_tasks(3, [[0, 1], [1, 0]]))

    def test_no_prerequisites(self):
        self.expect([0, 1, 2], Solution().schedule_tasks(3, []))

    def test_no_tasks(self):
        self.expect([], Solution().schedule_tasks(0, []))
