def first_repeat(readings: list[int]) -> int | None:
    seen = set()
    for value in readings:
        if value in seen:
            return value
        seen.add(value)
    return None
