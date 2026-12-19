class WordDictionary:
    def __init__(self):
        self.root = {}

    def add_word(self, word: str) -> None:
        node = self.root
        for character in word:
            node = node.setdefault(character, {})
        node[None] = True

    def search(self, word: str) -> bool:
        def matches(node, index):
            if index == len(word):
                return None in node
            character = word[index]
            if character == ".":
                return any(
                    key is not None and matches(child, index + 1)
                    for key, child in node.items()
                )
            return character in node and matches(node[character], index + 1)

        return matches(self.root, 0)
