class LibraryBook:
    def __init__(self) -> None:
        self.available = True

    def is_available(self) -> bool:
        return self.available

    def borrow(self) -> bool:
        if not self.available:
            return False
        self.available = False
        return True

    def give_back(self) -> None:
        self.available = True
