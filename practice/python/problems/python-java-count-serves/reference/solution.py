class Solution:
    def count_serves(self, events: list[str]) -> int:
        count = 0
        for event in events:
            if event == "serve":
                count += 1
        return count
