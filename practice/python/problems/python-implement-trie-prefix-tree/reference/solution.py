class Trie:
    def __init__(self):
        self.root = {}

    def insert(self, word: str) -> None:
        node = self.root
        for character in word:
            node = node.setdefault(character, {})
        node[None] = True

    def _find(self, prefix: str):
        node = self.root
        for character in prefix:
            if character not in node:
                return None
            node = node[character]
        return node

    def search(self, word: str) -> bool:
        node = self._find(word)
        return node is not None and None in node

    def starts_with(self, prefix: str) -> bool:
        return self._find(prefix) is not None
