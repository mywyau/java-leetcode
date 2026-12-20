class Solution:
    def pattern_positions(self, text: str, pattern: str) -> list[int]:
        if not pattern:
            return []

        prefix = [0] * len(pattern)
        matched = 0
        for index in range(1, len(pattern)):
            while matched > 0 and pattern[index] != pattern[matched]:
                matched = prefix[matched - 1]
            if pattern[index] == pattern[matched]:
                matched += 1
            prefix[index] = matched

        starts = []
        matched = 0
        for index, character in enumerate(text):
            while matched > 0 and character != pattern[matched]:
                matched = prefix[matched - 1]
            if character == pattern[matched]:
                matched += 1
            if matched == len(pattern):
                starts.append(index - len(pattern) + 1)
                # Keep the overlap so the next match can start inside this one.
                matched = prefix[matched - 1]
        return starts
