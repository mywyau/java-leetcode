from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        solution = Solution()
        self.expect({}, solution.index_labels([], []))
        self.expect({3: "Packed"}, solution.index_labels([3], ["Packed"]))
        self.expect({17: "Ready", 42: "Packed"}, solution.index_labels([42, 17, 42], ["Draft", "Ready", "Packed"]))
        labels = solution.index_labels([4, 8], ["Ready", "Ready"])
        self.expect("Ready", labels.get(4))
        self.expect("Ready", labels.get(8))
        self.expect(False, 5 in labels)
