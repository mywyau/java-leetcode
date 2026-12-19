class Solution:
    def serve_positions(self, events: list[str]) -> list[int]:
        return [index for index, event in enumerate(events) if event == "serve"]
