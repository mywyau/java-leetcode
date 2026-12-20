from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_root_in_middle_and_beyond_the_chain(self):
        self.expect(
            [3, 1, 0, 2, -1, 2, -1, 0],
            Solution().kth_managers([2, 0, -1, 1, 2, 1], [[3, 0], [3, 1], [3, 2], [3, 3], [3, 4], [4, 1], [2, 1000000000], [5, 2]]),
        )

    def test_a_jump_using_multiple_powers_of_two(self):
        self.expect([2, 0, -1], Solution().kth_managers([-1, 0, 1, 2, 3, 4, 5, 6], [[7, 5], [7, 7], [7, 8]]))

    def test_one_employee(self):
        self.expect([0, -1], Solution().kth_managers([-1], [[0, 0], [0, 1]]))

    def test_no_requests(self):
        self.expect([], Solution().kth_managers([-1], []))
