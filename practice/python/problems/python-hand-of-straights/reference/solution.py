from collections import Counter


class Solution:
    def is_n_straight_hand(self, hand: list[int], group_size: int) -> bool:
        if len(hand) % group_size:
            return False
        counts = Counter(hand)
        for start in sorted(counts):
            copies = counts[start]
            if copies == 0:
                continue
            for value in range(start, start + group_size):
                if counts[value] < copies:
                    return False
                counts[value] -= copies
        return True
