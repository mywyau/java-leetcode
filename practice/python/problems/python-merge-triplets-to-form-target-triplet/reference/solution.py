class Solution:
    def merge_triplets(self, triplets: list[list[int]], target: list[int]) -> bool:
        matches = [False, False, False]
        for triplet in triplets:
            if all(value <= limit for value, limit in zip(triplet, target)):
                for index, value in enumerate(triplet):
                    if value == target[index]:
                        matches[index] = True
        return all(matches)
