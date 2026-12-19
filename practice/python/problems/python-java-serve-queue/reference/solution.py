from collections import deque


class Solution:
    def serve(self, events: list[str]) -> list[str]:
        waiting = deque()
        served = []
        for event in events:
            if event == "serve":
                if waiting:
                    served.append(waiting.popleft())
            else:
                waiting.append(event)
        return served
