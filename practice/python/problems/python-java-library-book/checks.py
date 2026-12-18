from check_helpers import PracticeChecks
from solution import LibraryBook


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        first = LibraryBook()
        second = LibraryBook()
        self.expect(True, first.is_available())
        self.expect(True, first.borrow())
        self.expect(False, first.is_available())
        self.expect(False, first.borrow())
        self.expect(True, second.is_available())
        first.give_back()
        first.give_back()
        self.expect(True, first.is_available())
        self.expect(True, first.borrow())
