from collections import Counter


def count_codes(codes: list[str]) -> dict[str, int]:
    return dict(Counter(codes))
