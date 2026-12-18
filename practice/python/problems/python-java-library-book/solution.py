class LibraryBook:
    def __init__(self) -> None:
        raise NotImplementedError

    def is_available(self) -> bool:
        raise NotImplementedError

    def borrow(self) -> bool:
        raise NotImplementedError

    def give_back(self) -> None:
        raise NotImplementedError
