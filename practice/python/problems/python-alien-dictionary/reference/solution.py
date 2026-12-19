from heapq import heapify, heappop, heappush


class Solution:
    def alien_order(self, words: list[str]) -> str:
        neighbors = {character: set() for word in words for character in word}
        needed = dict.fromkeys(neighbors, 0)
        for first, second in zip(words, words[1:]):
            for left, right in zip(first, second):
                if left != right:
                    if right not in neighbors[left]:
                        neighbors[left].add(right)
                        needed[right] += 1
                    break
            else:
                if len(first) > len(second):
                    return ""

        ready = [character for character, count in needed.items() if count == 0]
        heapify(ready)
        order = []
        while ready:
            character = heappop(ready)
            order.append(character)
            for neighbor in neighbors[character]:
                needed[neighbor] -= 1
                if needed[neighbor] == 0:
                    heappush(ready, neighbor)
        return "".join(order) if len(order) == len(needed) else ""
