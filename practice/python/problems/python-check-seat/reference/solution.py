def is_available(seats: list[list[str]], row: int, column: int) -> bool:
    if not 0 <= row < len(seats):
        return False
    return 0 <= column < len(seats[row]) and seats[row][column] == "O"
