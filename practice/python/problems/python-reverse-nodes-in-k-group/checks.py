from check_helpers import PracticeChecks, chain, values
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        head = chain(2, 4, 6, 8, 9)
        second = head.next
        result = Solution().reverse_k_group(head, 2)
        self.expect(True, result == second)
        self.expect([4, 2, 8, 6, 9], values(result))
        self.expect([1], values(Solution().reverse_k_group(chain(1), 1)))
