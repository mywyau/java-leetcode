class Counter:
    def __init__(self, start: int) -> None:
        raise NotImplementedError

    def add(self, change: int) -> None:
        raise NotImplementedError

    def value(self) -> int:
        raise NotImplementedError
