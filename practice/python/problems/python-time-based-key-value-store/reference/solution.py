from collections import defaultdict
from bisect import bisect_right


class TimeMap:
    def __init__(self):
        self.history = defaultdict(list)

    def set(self, key: str, value: str, timestamp: int) -> None:
        self.history[key].append((timestamp, value))

    def get(self, key: str, timestamp: int) -> str:
        entries = self.history.get(key, ())
        index = bisect_right(entries, timestamp, key=lambda pair: pair[0]) - 1
        return entries[index][1] if index >= 0 else ""
