from collections import Counter


class Solution:
    def count_compatible_profiles(self, profiles: list[int], available_masks: list[int]) -> list[int]:
        frequency = Counter(profiles)
        counts = {}
        result = []
        for available in available_masks:
            if available not in counts:
                submask = available
                total = frequency[0]
                while submask:
                    total += frequency[submask]
                    submask = (submask - 1) & available
                counts[available] = total
            result.append(counts[available])
        return result
