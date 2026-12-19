class Solution:
    def arriving_names(self, events: list[str]) -> list[str]:
        arrivals = []
        for event in events:
            if event == "close":
                break
            if event == "serve":
                continue
            arrivals.append(event)
        return arrivals
