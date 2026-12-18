from check_helpers import PracticeChecks
from solution import MinStack


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        stack = MinStack()
        stack.push(5)
        stack.push(2)
        stack.push(2)
        stack.pop()
        self.expect(2, stack.get_min())
        stack.pop()
        self.expect(5, stack.top())
        self.expect(5, stack.get_min())
