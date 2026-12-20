class Solution:
    def next_larger_wait(self, seats: list[int]) -> list[int]:
        result = [0] * len(seats)
        waiting = []
        for index, count in enumerate(seats):
            while waiting and seats[waiting[-1]] < count:
                earlier = waiting.pop()
                result[earlier] = index - earlier
            waiting.append(index)
        return result
