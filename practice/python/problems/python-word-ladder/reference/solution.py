from collections import deque
from string import ascii_lowercase


class Solution:
    def ladder_length(self, begin_word: str, end_word: str, word_list: list[str]) -> int:
        remaining = set(word_list)
        if end_word not in remaining:
            return 0
        remaining.discard(begin_word)
        pending = deque([(begin_word, 1)])
        while pending:
            word, distance = pending.popleft()
            if word == end_word:
                return distance
            for index in range(len(word)):
                for letter in ascii_lowercase:
                    candidate = word[:index] + letter + word[index + 1:]
                    if candidate in remaining:
                        remaining.remove(candidate)
                        pending.append((candidate, distance + 1))
        return 0
