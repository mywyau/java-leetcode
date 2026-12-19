class Counter:
    def __init__(self, start: int) -> None:
        self.total = start

    def add(self, change: int) -> None:
        self.total += change

    def value(self) -> int:
        return self.total
