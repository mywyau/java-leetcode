class Solution:
    def partition_labels(self, s: str) -> list[int]:
        last = {character: index for index, character in enumerate(s)}
        sizes = []
        start = end = 0
        for index, character in enumerate(s):
            end = max(end, last[character])
            if index == end:
                sizes.append(end - start + 1)
                start = index + 1
        return sizes
