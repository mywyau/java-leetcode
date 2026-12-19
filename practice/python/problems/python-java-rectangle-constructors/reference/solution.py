class Rectangle:
    def __init__(self, width: int, height: int | None = None) -> None:
        self.width = width
        self.height = width if height is None else height

    def area(self) -> int:
        return self.width * self.height
